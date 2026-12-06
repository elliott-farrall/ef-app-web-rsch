locals {
  config = merge([
    for f in sort(fileset("${path.root}/../environments/${var.environment}", "*.yaml")) :
    yamldecode(file("${path.root}/../environments/${var.environment}/${f}"))
  ]...)
}

locals {
  site = {
    name       = "ef-${var.environment}-${local.config.site.app}"
    bucket     = "ef-${var.environment}-${local.config.site.app}-site"
    region     = upper(local.config.site.region)
    domain     = local.config.site.domain
    hostname   = local.config.site.hostname
    repo       = "${local.config.site.github.owner}/${local.config.site.github.repo}"
    deployment = "${local.config.site.github.owner}/${local.config.site.github.repo}"
  }
}

locals {
  deploy = {
    pool                  = local.config.site.deploy.pool
    provider              = local.config.site.deploy.provider
    account_id            = "sa-${local.config.site.deploy.account}"
    attribute_condition   = "assertion.repository == \"${local.site.repo}\""
    attribute_template    = "principalSet://iam.googleapis.com/projects/${data.google_project.this.number}/locations/global/workloadIdentityPools/%s/attribute.repository/${local.site.repo}"
    workload_provider_key = google_iam_workload_identity_pool_provider.github.name
  }
}
