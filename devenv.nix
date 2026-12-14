{
  pkgs,
  inputs,
  ...
}: let
  unstable = inputs.nixpkgs-unstable.legacyPackages.${pkgs.stdenv.system};
in {
  env = {
    GREET = "Mario's CV Development Environment";
  };

  packages = with pkgs; [
    just
    git
    sops
    rendercv
    # The hooks of prek.toml.
    prek
    unstable.convco
    alejandra
    markdownlint-cli
    yamllint
    ruff
  ];

  languages.python = {
    enable = true;
    package = pkgs.python3.withPackages (ps: [
      ps.pyyaml
    ]);
  };

  enterShell = ''
    echo $GREET
    prek install -t pre-commit -t commit-msg
  '';
}
