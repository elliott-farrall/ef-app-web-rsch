locals {
  config = merge([
    for f in sort(fileset("${path.root}/../environments/${var.environment}", "*.yaml")) :
    yamldecode(file("${path.root}/../environments/${var.environment}/${f}"))
  ]...)

  site = {
    name     = "ef-${var.environment}-${local.config.site.app}"
    bucket   = "ef-${var.environment}-${local.config.site.app}-site"
    region   = upper(local.config.site.region)
    domain   = local.config.site.domain
    hostname = local.config.site.hostname
  }

  github = {
    owner = local.config.github.owner
    repo  = local.config.github.repo
  }

  deploy = {
    pool                = local.config.deploy.pool
    provider            = local.config.deploy.provider
    account_id          = "sa-${local.config.deploy.account}"
    repo                = "${local.github.owner}/${local.github.repo}"
    attribute_condition = "assertion.repository == \"${local.github.owner}/${local.github.repo}\""
    attribute_template  = "principalSet://iam.googleapis.com/projects/${data.google_project.this.number}/locations/global/workloadIdentityPools/%s/attribute.repository/${local.github.owner}/${local.github.repo}"
  }
}
