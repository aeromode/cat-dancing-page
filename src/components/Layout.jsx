import '../styles/animations.css'

export default function Layout({ children }) {
  return (
    <main className="layout">
      <header className="header">
        <h1 className="title">
          <span className="title-emoji" aria-hidden="true">🐱</span>
          Dancing Cat
          <span className="title-emoji" aria-hidden="true">🎵</span>
        </h1>
        <p className="subtitle">춤추는 고양이를 감상하세요!</p>
      </header>
      <section className="stage" aria-label="고양이 댄스 무대">
        {children}
      </section>
    </main>
  )
}
