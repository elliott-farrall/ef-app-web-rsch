provider "google" {
  project = local.site.name
}

provider "github" {
  owner = local.config.site.github.owner
}
