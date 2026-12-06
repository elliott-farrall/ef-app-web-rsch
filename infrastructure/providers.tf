provider "google" {
  project = local.site.name
}

provider "github" {
  owner = local.github.owner
}
