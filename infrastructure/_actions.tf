resource "github_actions_variable" "deploy" {
  for_each = {
    GCP_DEPLOY_SA    = google_service_account.deploy.email
    GCP_WIF_PROVIDER = google_iam_workload_identity_pool_provider.github.name
  }

  repository = local.github.repo
  name       = each.key
  value      = each.value
}
