import React, { useState } from 'react';
import styles from './Header.module.css';

export function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles['header-container']}>
        <div className={styles['header-esquerda']}>
          <a href="/" className={styles['logo-link']} aria-label="Página inicial Ecoloop">
            <b className={styles['logo-icone']} aria-hidden="true">♻</b>
            <b className={styles['logo-texto']}>Ecoloop</b>
            <small>Gestão inteligente do seu resíduo</small>
          </a>

          <nav className={`${styles.menu} ${menuAberto ? styles['menu-aberto'] : ''}`} aria-label="Navegação principal">
            <a href="#inicio" className={styles['menu-link']}>
              <b>Pontos</b>
              <small>/ Hub Coleta</small>
            </a>
            <a href="#guia" className={`${styles['menu-link']} ${styles.ativo}`}>
              <b>Guia de</b>
              <small>Descarte</small>
            </a>
            <a href="#impacto" className={styles['menu-link']}>
              <b>Meu</b>
              <small>Impacto</small>
            </a>
            <a href="#cooperativas" className={styles['menu-link']}>
              <b>Para</b>
              <small>Cooperativas</small>
            </a>
            <a href="#parceiros" className={`${styles['menu-link']} ${styles['link-com-selo']}`}>
              <b>Parceiros</b>
              <small className={styles['selo-novo']}>Beta</small>
            </a>
          </nav>
        </div>

        <div className={styles['header-direita']}>
          <label className={styles['campo-busca']}>
            <b aria-hidden="true">⌕</b>
            <input type="search" placeholder="Buscar CEP, material..." aria-label="Buscar CEP ou material" />
          </label>

          <a href="#cadastrar" className={styles['btn-principal']}>
            <b aria-hidden="true">＋</b>
            <strong>Cadastrar Ecoponto</strong>
          </a>

          <button className={styles['btn-notificacao']} title="Notificações" type="button">
            <b aria-hidden="true">♟</b>
            <i className={styles['bolinha-verde']} />
          </button>

          <a href="#perfil" className={styles['perfil-link']}>
            <b className={styles['perfil-foto']}>M</b>
            <b className={styles['perfil-info']}>
              <strong>Mendes</strong>
              <small>Cooperativa<br />Ativa</small>
            </b>
          </a>

          <button
            className={`${styles['menu-mobile']} ${menuAberto ? styles['menu-mobile-aberto'] : ''}`}
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <i /><i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}