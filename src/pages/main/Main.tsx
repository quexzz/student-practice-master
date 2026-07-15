import './Main.css';

import {useEffect, useState} from 'react';

import portalLogo from './images/cat.png';

const matches = [
    {
        number: '01',
        teams: 'Aurora vs Nexus',
        format: 'Upper bracket - BO3',
        time: '18:00',
        status: 'Soon',
    },
    {
        number: '02',
        teams: 'Falcons vs Titan',
        format: 'Elimination - BO5',
        time: '20:30',
        status: 'Hot',
    },
    {
        number: '03',
        teams: 'Nova vs Rift',
        format: 'Showmatch - BO1',
        time: '22:00',
        status: 'Late',
    },
];

const news = [
    {
        tag: 'Breaking',
        title: 'World champions lose the first qualification match',
        text: 'The favorite drops to the lower bracket after a fast and nervous opening map.',
    },
    {
        tag: 'Transfer',
        title: 'A star player returns before the summer play-off',
        text: 'Analysts expect this move to change the balance between the top teams.',
    },
    {
        tag: 'Guide',
        title: 'Play-off route: key matches, risks, and hidden favorites',
        text: 'A short overview of the teams that can surprise the audience this week.',
    },
];

const players = [
    ['ShadowFox', 'Aurora', '98.4 MVP'],
    ['Mira', 'Nova', '96.8 Carry'],
    ['Razor', 'Titan', '95.1 Entry'],
    ['Kyr', 'Falcons', '93.7 Support'],
];

export const MainPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const updateDate = () => {
            const date = new Date().toLocaleDateString('en-US', {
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
                            <span className="brand-caption">Practice 2026</span>
                            <strong>Cyber Pulse</strong>
                        </span>
                    </a>

                    <nav className="site-nav" aria-label="Main navigation">
                        <a href="#/main">News</a>
                        <a href="#/tournaments">Matches</a>
                        <a href="#/players">Players</a>
                        <a href="#/teams">Teams</a>
                    </nav>

                    <div className="header-status">
                        <span className="live-dot" />
                        <span>16 live events</span>
                    </div>
                </header>

                <section className="hero-section">
                    <div className="hero-content">
                        <p className="section-caption">Cybersport / season 2026</p>
                        <h1 className="hero-title">
                            Play louder than everyone
                        </h1>
                        <p className="hero-description">
                            A main page for the esports portal: match schedule, hot news, team rating,
                            player highlights, and community updates in one place.
                        </p>

                        <div className="hero-actions">
                            <a className="primary-button" href="#/tournaments">Open matches</a>
                            <a className="secondary-button" href="#/teams">View teams</a>
                        </div>
                    </div>

                    <article className="event-card">
                        <img className="event-logo" src={portalLogo} alt="Cyber Pulse mark" />
                        <p className="section-caption">Main event</p>
                        <h2>Aurora vs Nova</h2>
                        <p>Grand final starts at 20:30. The winner takes first place in the season rating.</p>
                    </article>
                </section>

                <section className="date-panel" aria-label="Current date">
                    <span>Today</span>
                    <strong>{currentDate}</strong>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <p className="section-caption">Tournaments</p>
                        <h2>Match schedule</h2>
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
                        <p className="section-caption">News</p>
                        <h2>Important stories</h2>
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
                        <p className="section-caption">Players</p>
                        <h2>Season leaders</h2>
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
                    <p>Cyber Pulse - esports portal as a digital arena.</p>
                    <span>Updated: {currentDate}</span>
                </footer>
            </div>
        </div>
    );
};
