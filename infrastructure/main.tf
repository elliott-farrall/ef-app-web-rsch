module "site" {
  source = "./modules/site"

  project_id  = local.site.name
  region      = local.site.region
  bucket_name = local.site.bucket
}

module "auth" {
  source = "./modules/auth"

  project_id  = local.site.name
  repo        = local.deploy.repo
  pool_id     = local.deploy.pool
  provider_id = local.deploy.provider
  account_id  = local.deploy.account_id
}
