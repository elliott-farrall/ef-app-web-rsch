{
  inputs = {
    systems = {
      url = "github:nix-systems/x86_64-linux";
      flake = false;
    };
    flake-parts = {
      url = "github:hercules-ci/flake-parts";
    };
    nixpkgs = {
      url = "github:NixOS/nixpkgs/nixos-unstable";
    };
  };

  outputs = inputs: inputs.flake-parts.lib.mkFlake { inherit inputs; } {
    systems = import inputs.systems;

    perSystem = { pkgs, ... }: {
      devShells.npm = with pkgs; mkShell {
        packages = [
          importNpmLock.hooks.linkNodeModulesHook
          nodejs
        ];

        npmDeps = importNpmLock.buildNodeModules {
          npmRoot = ./.;
          inherit nodejs;
        };
      };
    };
  };
}
