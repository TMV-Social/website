{
  description = "A Nix-flake-based Astro development environment";

  inputs = {
    nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";
    kiwari = {
      url = "github:Cody-W-Tucker/kiwari";
      inputs = {
        nixpkgs.follows = "nixpkgs";
        llm-agents.inputs.nixpkgs.follows = "nixpkgs";
      };
    };
  };

  outputs =
    { self, ... }@inputs:

    let
      inherit (inputs.nixpkgs) lib;
      supportedSystems = [
        "x86_64-linux"
        "aarch64-linux"
      ];
      scriptDir = ./scripts;
      loadWorkarounds =
        if builtins.pathExists ./workarounds.nix then import ./workarounds.nix else _: { };
      needs = if builtins.pathExists ./needs.nix then import ./needs.nix else { };
      perSystem = lib.genAttrs supportedSystems (
        system:
        let
          pkgs = inputs.nixpkgs.legacyPackages.${system}.extend inputs.self.overlays.default;
          mkScript =
            name: file:
            pkgs.writeShellApplication {
              inherit name;
              bashOptions = [
                "errexit"
                "pipefail"
              ];
              text = builtins.readFile file;
            };

          astro-init = mkScript "astro-init" (scriptDir + "/astro-init.sh");
        in
        {
          packages = {
            turn-check = inputs.kiwari.packages.${system}.turn-check;
            skills = inputs.kiwari.packages.${system}.kiwari;
          };

          checks = {
            kiwari = pkgs.runCommandLocal "kiwari-lint" { } ''
              cd ${self}
              ${inputs.kiwari.packages.${system}.lint}/bin/lint
              touch $out
            '';
          }
          // inputs.kiwari.lib.workaroundChecks {
            inherit pkgs needs;
            today = self.lastModifiedDate;
            workarounds = loadWorkarounds { inherit pkgs; };
          };

          devShells = {
            check = pkgs.mkShellNoCC {
              packages = [ pkgs.nodejs ];
            };

            default = pkgs.mkShellNoCC {
              packages = [
                pkgs.nodejs
                pkgs.pnpm
                pkgs.yarn
                pkgs.git
                astro-init
                inputs.kiwari.packages.${system}.tools
              ];

              shellHook = ''
                ${inputs.kiwari.packages.${system}.tools}/bin/kiwari open bash javascript nix tsx typescript

                if [ -f package.json ] && [ ! -d node_modules ]; then
                  echo "Installing dependencies..."
                  npm install
                  echo ""
                fi

                if [ -f astro.config.mjs ] || [ -f astro.config.ts ]; then
                  echo "Astro: npm run dev | build | preview"
                  echo "Lint: npm run lint | typecheck | format"
                else
                  echo "Run: astro-init"
                fi
              '';
            };
          };
        }
      );
      output = name: lib.mapAttrs (_: outputs: outputs.${name}) perSystem;
    in
    {
      overlays.default = final: prev: rec {
        nodejs = prev.nodejs;
        yarn = (prev.yarn.override { inherit nodejs; });
      };

      packages = output "packages";
      checks = output "checks";
      devShells = output "devShells";
    };
}
