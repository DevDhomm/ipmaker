# IPMakerApp

Une application moderne pour la gestion et la génération d'adresses IP, construite avec Tauri + React.

## 🚀 Fonctionnalités

- Interface utilisateur moderne et intuitive
- Génération d'adresses IP
- Support multi-plateformes (Windows, Linux, macOS)
- Performance native grâce à Tauri

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/) (16.0.0 ou supérieur)
- [Rust](https://www.rust-lang.org/tools/install)
- [Tauri CLI](https://tauri.app/v1/guides/getting-started/prerequisites)

### Configuration supplémentaire selon votre système d'exploitation :

#### Windows

- Microsoft Visual Studio C++ Build Tools
- WebView2

#### Linux

- Les bibliothèques de développement nécessaires :
  ```bash
  sudo apt update
  sudo apt install libwebkit2gtk-4.0-dev build-essential curl wget libssl-dev libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev
  ```

#### macOS

- Xcode Command Line Tools
  ```bash
  xcode-select --install
  ```

## 🛠️ Installation

1. Clonez le dépôt :

   ```bash
   git clone https://github.com/DevDhomm/ipmaker.git
   cd ipmaker
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

## 🚀 Développement

Pour lancer l'application en mode développement :

```bash
npm run tauri dev
```

## 📦 Construction

Pour construire l'application :

```bash
npm run tauri build
```

Les fichiers d'installation seront disponibles dans le dossier :
`src-tauri/target/release/bundle/`

## 📥 Installation

### Linux

- Debian/Ubuntu : Utilisez le fichier `.deb`
  ```bash
  sudo dpkg -i ipmakerapp_0.1.0_amd64.deb
  ```
- Fedora/RHEL : Utilisez le fichier `.rpm`
  ```bash
  sudo rpm -i ipmakerapp-0.1.0-1.x86_64.rpm
  ```

### Windows

- Exécutez le fichier `.msi` ou `.exe`

### macOS

- Ouvrez le fichier `.dmg` et glissez l'application dans le dossier Applications

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Auteur

- [DevDhomm](https://github.com/DevDhomm)
