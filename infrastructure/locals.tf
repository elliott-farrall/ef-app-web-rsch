locals {
  config = merge([
    for f in sort(fileset("${path.root}/../environments/${var.environment}", "*.yaml")) :
    yamldecode(file("${path.root}/../environments/${var.environment}/${f}"))
  ]...)

  site_name   = "ef-${var.environment}-${local.config.site.app}"
  bucket_name = "${local.site_name}-site"
}
