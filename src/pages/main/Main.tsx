import './Main.css';

import {useEffect, useState} from 'react';

import portalLogo from './images/cat.png';

const matches = [
    {
        number: '01',
        teams: 'Aurora против Nexus',
        format: 'Верхняя сетка - BO3',
        time: '18:00',
        status: 'Скоро',
    },
    {
        number: '02',
        teams: 'Falcons против Titan',
        format: 'Матч на вылет - BO5',
        time: '20:30',
        status: 'Горячо',
    },
    {
        number: '03',
        teams: 'Nova против Rift',
        format: 'Шоу-матч - BO1',
        time: '22:00',
        status: 'Поздно',
    },
];

const news = [
    {
        tag: 'Срочно',
        title: 'Чемпионы мира проигрывают первый матч квалификации',
        text: 'Главный фаворит падает в нижнюю сетку после быстрой и нервной стартовой карты.',
    },
    {
        tag: 'Трансфер',
        title: 'Звездный игрок возвращается перед летним плей-офф',
        text: 'Аналитики ждут, что этот переход изменит баланс сил среди сильнейших команд.',
    },
    {
        tag: 'Гайд',
        title: 'Путь плей-офф: ключевые матчи, риски и скрытые фавориты',
        text: 'Короткий обзор команд, которые могут удивить зрителей уже на этой неделе.',
    },
];

const players = [
    ['ShadowFox', 'Aurora', '98.4 MVP'],
    ['Mira', 'Nova', '96.8 Керри'],
    ['Razor', 'Titan', '95.1 Энтри'],
    ['Kyr', 'Falcons', '93.7 Саппорт'],
];

export const MainPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const updateDate = () => {
            const date = new Date().toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                weekday: 'long',
                year: 'numeric',
            });

            setCurrentDate(date);
        };

        updateDate();

        const timer = setInterval(updateDate, 60000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="main">
            <div className="page-shell">
                <header className="site-header">
                    <a className="brand-link" href="#/main">
                        <span className="brand-mark">CP</span>
                        <span className="brand-text">
                            <span className="brand-caption">Практика 2026</span>
                            <strong>Cyber Pulse</strong>
                        </span>
                    </a>

                    <nav className="site-nav" aria-label="Главная навигация">
                        <a href="#/main">Новости</a>
                        <a href="#/tournaments">Матчи</a>
                        <a href="#/players">Игроки</a>
                        <a href="#/teams">Команды</a>
                    </nav>

                    <div className="header-status">
                        <span className="live-dot" />
                        <span>16 live-событий</span>
                    </div>
                </header>

                <section className="hero-section">
                    <div className="hero-content">
                        <p className="section-caption">Киберспорт / сезон 2026</p>
                        <h1 className="hero-title">
                            Играй громче всех
                        </h1>
                        <p className="hero-description">
                            Главный экран твоего сезона в киберспорте: расписание матчей, горячие новости,
                            рейтинг команд, сильнейшие игроки и движение комьюнити в одном месте.
                        </p>

                        <div className="hero-actions">
                            <a className="primary-button" href="#/tournaments">Смотреть сетку</a>
                            <a className="secondary-button" href="#/teams">Открыть команды</a>
                        </div>
                    </div>

                    <article className="event-card">
                        <img className="event-logo" src={portalLogo} alt="Знак Cyber Pulse" />
                        <p className="section-caption">Главное событие</p>
                        <h2>Aurora против Nova</h2>
                        <p>Гранд-финал стартует в 20:30. Победитель забирает первое место в рейтинге сезона.</p>
                    </article>
                </section>

                <section className="date-panel" aria-label="Текущая дата">
                    <span>Сегодня</span>
                    <strong>{currentDate}</strong>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <p className="section-caption">Турниры</p>
                        <h2>Расписание матчей</h2>
                    </div>

                    <div className="match-list">
                        {matches.map((match) => (
                            <article className="match-row" key={match.number}>
                                <b>{match.number}</b>
                                <div className="match-info">
                                    <h3>{match.teams}</h3>
                                    <p>{match.format}</p>
                                </div>
                                <div className="match-time">
                                    <strong>{match.time}</strong>
                                    <span>{match.status}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <p className="section-caption">Новости</p>
                        <h2>Главные события</h2>
                    </div>

                    <div className="news-grid">
                        {news.map((item) => (
                            <article className="news-card" key={item.tag}>
                                <span>{item.tag}</span>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="content-section player-section">
                    <div className="section-heading">
                        <p className="section-caption">Игроки</p>
                        <h2>Лидеры сезона</h2>
                    </div>

                    <div className="player-list">
                        {players.map(([nickname, team, rating], index) => (
                            <article className="player-card" key={nickname}>
                                <b>{String(index + 1).padStart(2, '0')}</b>
                                <div>
                                    <h3>{nickname}</h3>
                                    <p>{team}</p>
                                </div>
                                <strong>{rating}</strong>
                            </article>
                        ))}
                    </div>
                </section>

                <footer className="site-footer">
                    <p>Cyber Pulse - киберспортивный портал как цифровая арена.</p>
                    <span>Обновлено: {currentDate}</span>
                </footer>
            </div>
        </div>
    );
};
