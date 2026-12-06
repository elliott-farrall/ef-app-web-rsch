output "deploy_service_account" {
  value = module.auth.deploy_service_account
}

output "workload_identity_provider" {
  value = module.auth.workload_identity_provider
}
