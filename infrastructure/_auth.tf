data "google_project" "this" {
  project_id = local.site.name
}

resource "google_project_service" "iam" {
  service            = "iam.googleapis.com"
  disable_on_destroy = false
}

resource "google_project_service" "iamcredentials" {
  service            = "iamcredentials.googleapis.com"
  disable_on_destroy = false
}

resource "google_service_account" "deploy" {
  account_id   = local.deploy.account_id
  display_name = "GitHub Actions site deploy"

  depends_on = [google_project_service.iam]
}

resource "google_project_iam_member" "deploy" {
  project = local.site.name
  role    = "roles/storage.objectAdmin"
  member  = "serviceAccount:${google_service_account.deploy.email}"
}

resource "google_iam_workload_identity_pool" "github" {
  workload_identity_pool_id = local.deploy.pool
  display_name              = "GitHub Actions"

  depends_on = [google_project_service.iam]
}

resource "google_iam_workload_identity_pool_provider" "github" {
  workload_identity_pool_id          = google_iam_workload_identity_pool.github.workload_identity_pool_id
  workload_identity_pool_provider_id = local.deploy.provider
  display_name                       = "GitHub Actions OIDC"

  attribute_condition = local.deploy.attribute_condition

  attribute_mapping = {
    "google.subject"       = "assertion.sub"
    "attribute.repository" = "assertion.repository"
    "attribute.ref"        = "assertion.ref"
  }

  oidc {
    issuer_uri = "https://token.actions.githubusercontent.com"
  }
}

resource "google_service_account_iam_member" "deploy" {
  service_account_id = google_service_account.deploy.name
  role               = "roles/iam.workloadIdentityUser"
  member             = format(local.deploy.attribute_template, google_iam_workload_identity_pool.github.workload_identity_pool_id)
}

resource "github_actions_variable" "deploy" {
  for_each = {
    GCP_DEPLOY_SA    = google_service_account.deploy.email
    GCP_WIF_PROVIDER = google_iam_workload_identity_pool_provider.github.name
  }

  repository = local.github.repo
  name       = each.key
  value      = each.value
}
