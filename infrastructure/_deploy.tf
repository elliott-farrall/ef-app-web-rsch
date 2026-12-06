resource "google_service_account" "deploy" {
  account_id   = local.deploy.account_id
  display_name = "GitHub Actions site deploy"
}

resource "google_project_iam_member" "deploy" {
  project = local.site_name
  role    = "roles/storage.objectAdmin"
  member  = "serviceAccount:${google_service_account.deploy.email}"

  depends_on = [google_project_service.this]
}

resource "google_iam_workload_identity_pool" "github" {
  workload_identity_pool_id = local.deploy.pool
  display_name              = "GitHub Actions"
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
