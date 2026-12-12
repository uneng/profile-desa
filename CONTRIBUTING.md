# Contributing to Portal Profil Desa 🤝

Thank you for your interest in contributing to **Portal Profil Desa**! Whether you are fixing a typo, improving mobile accessibility, or adding new civic-tech features, your contributions help rural villages (*Desa*) across Indonesia build better digital portals.

*Terima kasih atas minat Anda untuk berkontribusi pada **Portal Profil Desa**! Baik itu memperbaiki kesalahan ketik, meningkatkan aksesibilitas seluler, maupun menambahkan fitur baru, kontribusi Anda membantu desa-desa di seluruh Indonesia memiliki portal digital yang lebih baik.*

---

## 🛠 Ways to Contribute / Cara Berkontribusi

*   **Report Bugs:** Found a broken layout, chart rendering issue, or dead link? Open an issue with steps to reproduce it.
*   **Suggest Enhancements:** Have ideas for village public services (e.g., surat menyurat online, CMS integration, or OpenData APIs)? Share them in the Issues tab.
*   **Improve Documentation:** Help clarify setup instructions or translate guides for local village operators.
*   **Submit Code:** Pick an open issue or propose a new feature via a Pull Request.

---

## 💻 Local Development Setup / Pengaturan Lingkungan Lokal

1.  **Fork & Clone** the repository:
    ```bash
    git clone https://github.com
    cd profile-desa
    ```
2.  **Install Dependencies** (this project uses `pnpm`):
    ```bash
    pnpm install
    ```
3.  **Run the Development Server:**
    ```bash
    pnpm dev
    ```
4.  Open `http://localhost:3000` in your browser to verify everything runs smoothly.

---

## 📏 Coding Guidelines / Standar Kode

To keep the codebase clean and consistent, please follow these rules:

*   **TypeScript:** Ensure strict type safety (`no any` where possible) and run `pnpm build` before submitting to verify there are no type or build errors.
*   **Styling:** Use **Tailwind CSS v4** utility classes strictly. Avoid inline styles (`style={{ ... }}`).
*   **Responsiveness & Dark Mode:** Test your UI changes on both mobile and desktop viewports, as well as in both Light and Dark themes.
*   **Commit Messages:** Use clear, descriptive commit prefixes (e.g., `feat:`, `fix:`, `docs:`, `style:`, `refactor:`).

---

## 🚀 Pull Request Process / Proses Pull Request

1.  Create a new branch from `main` (`git checkout -b feat/your-feature-name`).
2.  Make your changes and commit them with clear messages.
3.  Push your branch to your fork (`git push origin feat/your-feature-name`).
4.  Open a **Pull Request** against the `main` branch of `uneng/profile-desa` and describe what problem your PR solves.

---

## 📜 Code of Conduct / Kode Etik

Please be respectful, constructive, and inclusive in all discussions, issues, and code reviews. Let's build impactful open-source tools together!
