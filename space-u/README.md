# 株式会社SPACE U リニューアル用デモサイト

GitHub Pages でそのまま公開できる静的サイトです（ビルド不要）。

## 公開手順
1. このフォルダの中身をリポジトリの直下にアップロード
2. Settings → Pages → Branch を `main` / `(root)` にして Save
3. 数分後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で表示されます

## ページ一覧（本番スラッグ → ファイル）
- `/` → index.html
- `/service` → service.html
- `/business` → business.html
- `/blog-ex/instance` → works.html
- `/recruit/message` → recruit-message.html
- `/recruit/beginner` → recruit-beginner.html
- `/recruit/experienced` → recruit-experienced.html
- `/recruit/oneday` → recruit-oneday.html
- `/recruit` → recruit.html
- `/about` → about.html
- `/company` → company.html
- `/faq` → faq.html
- `/blog` → blog.html
- `/form/inquiry` → contact.html

## 注意
- デモ用に本番スラッグ（/service など）を相対リンク（service.html など）に置き換えています。
- お問い合わせ・応募フォーム、施工実績・ブログ一覧、新着情報は Cuezilla の動的パーツのプレビューです（送信・更新はできません）。
- 本番の動的パーツ用 CSS は add.css にあります。
- デモが検索に出ないよう、全ページに `<meta name="robots" content="noindex, nofollow">` を入れています（本番公開時は削除）。求人の構造化データ（JobPosting）もデモでは検索に載りません。
