terraform {
  backend "remote" {
    workspaces {
      name = "ef-dev-web-rsch"
    }
  }
}
