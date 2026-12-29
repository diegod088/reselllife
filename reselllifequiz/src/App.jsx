import { useState, useEffect } from 'react';
import './index.css';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbypepFRVOrmmE8hR2wgSpRY-gyLLwxzf9VVVoFx1v4VWMP0wXvexiS5XKuXuYGjxwSgDg/exec';

const SITE_BASE = 'https://www.resellife.it';
const CALENDLY_URL = 'https://calendly.com/resellifeacademy';
const WHATSAPP_QUIZ_URL =
  'https://wa.me/393398420279?text=Ciao%21%20Ho%20fatto%20il%20quiz%20Resellife%20e%20vorrei%20capire%20da%20dove%20iniziare';

const WhatsAppDarkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const questions = [
  {
    id: 1,
    title: 'Hai già venduto qualcosa online (Vinted, Depop, o simili)?',
    options: [
      'Mai provato',
      'Qualche volta, per liberarmi di roba vecchia',
      'Sì, lo faccio già con una certa regolarità',
    ],
  },
  {
    id: 2,
    title: 'Quanto tempo puoi dedicare al reselling ogni settimana?',
    options: ['Meno di 2 ore', 'Tra 2 e 5 ore', 'Più di 5 ore'],
  },
  {
    id: 3,
    title: 'Cosa vuoi fare con il reselling?',
    options: [
      'Iniziare da zero',
      'Vendere di più e meglio',
      'Sto solo curiosando',
    ],
  },
  {
    id: 4,
    title: 'Con che budget vuoi partire con il reselling?',
    options: ['Meno di 100 €', '100–300 €', '300–1.000 €', 'Oltre 1.000 €'],
  },
  {
    id: 5,
    title: 'Qual è la cosa che ti blocca di più in questo momento?',
    options: [
      'Non so da dove iniziare',
      'Non ho tempo per informarmi/organizzarmi',
      'Non so scegliere i prodotti giusti',
      'Non mi fido a partire senza sapere se funziona davvero',
    ],
  },
  {
    id: 6,
    title: 'Quanti anni hai?',
    options: ['Meno di 18', '18–25', 'Più di 25'],
  },
];

function calculateScore(ans) {
  let score = 40;
  if (ans[1] === 'Qualche volta, per liberarmi di roba vecchia') score += 10;
  else if (ans[1] === 'Sì, lo faccio già con una certa regolarità') score += 20;

  if (ans[2] === 'Tra 2 e 5 ore') score += 10;
  else if (ans[2] === 'Più di 5 ore') score += 20;

  if (ans[4] === '100–300 €') score += 5;
  else if (ans[4] === '300–1.000 €') score += 10;
  else if (ans[4] === 'Oltre 1.000 €') score += 15;

  return score;
}

function App() {
  const [screen, setScreen] = useState(0);
  const [answers, setAnswers] = useState({});
  const [formData, setFormData] = useState({ nome: '', email: '', telefono: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const isCompleted = localStorage.getItem('resellifeQuizCompleted');
      if (isCompleted === 'true') {
        const savedAnswers = JSON.parse(localStorage.getItem('resellifeQuizAnswers') || '{}');
        if (Object.keys(savedAnswers).length > 0) {
          setAnswers(savedAnswers);
          setScreen(8);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleStart = () => setScreen(1);

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    setScreen(screen + 1);
  };

  const handleBack = () => {
    setSubmitError('');
    if (screen > 1 && screen <= 7) setScreen(screen - 1);
    else if (screen === 1) setScreen(0);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: null }));
    if (submitError) setSubmitError('');
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.nome.trim()) errors.nome = 'Inserisci il tuo nome';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Inserisci un indirizzo email valido';
    }
    const phoneRegex = /^[0-9+\s()-]{6,20}$/;
    if (!formData.telefono.trim() || !phoneRegex.test(formData.telefono.trim())) {
      errors.telefono = 'Inserisci un numero di telefono valido';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError('');

    const score = calculateScore(answers);
    const payload = {
      nome: formData.nome.trim(),
      email: formData.email.trim(),
      telefono: formData.telefono.trim(),
      privacy: 'Informativa visionata',
      score,
      answers,
    };

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Errore di rete');
      const data = await response.json();
      if (!data || data.result !== 'success') {
        throw new Error(data?.message || 'Salvataggio non riuscito');
      }

      try {
        localStorage.setItem('resellifeQuizCompleted', 'true');
        localStorage.setItem('resellifeQuizAnswers', JSON.stringify(answers));
      } catch {
        // ignore storage errors
      }

      window.scrollTo(0, 0);
      setScreen(8);
    } catch {
      setSubmitError(
        'Non siamo riusciti a registrare la richiesta in questo momento. Riprova tra poco oppure scrivici direttamente su WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetQuiz = () => {
    try {
      localStorage.removeItem('resellifeQuizCompleted');
      localStorage.removeItem('resellifeQuizAnswers');
    } catch {
      // ignore storage errors
    }
    setAnswers({});
    setFormData({ nome: '', email: '', telefono: '' });
    setFormErrors({});
    setSubmitError('');
    window.scrollTo(0, 0);
    setScreen(0);
  };

  const totalQuestions = questions.length;
  const score = calculateScore(answers);

  return (
    <div className="app-container">
      <div className="video-background-container">
        <video autoPlay loop muted playsInline className="background-video">
          <source src="/video_2026-09-10_21-39-45.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
      </div>

      {screen >= 1 && screen <= totalQuestions && (
        <div className="progress-container-fixed">
          <div
            className="progress-bar-fixed"
            style={{ width: `${(screen / totalQuestions) * 100}%` }}
          ></div>
        </div>
      )}

      <header className="header-bar">
        <a href={SITE_BASE} aria-label="Torna alla home di Resellife">
          <img src="/logo-oficial.png" alt="Resellife Academy" className="academy-logo-svg" />
        </a>

        {screen === 0 || screen === 8 ? (
          <a href={SITE_BASE} className="header-site-btn">
            Vai al sito ↗
          </a>
        ) : (
          <span className="step-counter">
            {screen <= totalQuestions
              ? `Domanda ${screen} di ${totalQuestions}`
              : 'Ultimo passaggio'}
          </span>
        )}
      </header>

      {screen >= 1 && screen <= 7 && (
        <div className="back-row">
          <button type="button" className="back-btn" onClick={handleBack}>
            ← Indietro
          </button>
        </div>
      )}

      <div className="content-wrapper">
        {screen === 0 && (
          <div className="start-card">
            <p className="eyebrow">Test orientativo · 6 domande</p>
            <h1 className="main-title">SCOPRI IL TUO PROFILO DA RESELLER</h1>
            <p className="subtitle">
              Scopri in 60 secondi da dove iniziare con il reselling
            </p>
            <button type="button" className="btn-primary" onClick={handleStart}>
              INIZIA IL QUIZ →
            </button>
          </div>
        )}

        {screen >= 1 && screen <= totalQuestions && (
          <div>
            <h2 className="question-title">{questions[screen - 1].title}</h2>
            <div className="options-container">
              {questions[screen - 1].options.map((option, index) => {
                const isSelected = answers[questions[screen - 1].id] === option;
                return (
                  <button
                    key={index}
                    type="button"
                    className={`option-card ${isSelected ? 'option-selected' : ''}`}
                    onClick={() => handleAnswer(questions[screen - 1].id, option)}
                  >
                    <span className="option-text">{option}</span>
                    <span className="option-arrow" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {screen === 7 && (
          <form className="form-card" onSubmit={handleSubmit} noValidate>
            <h2 className="question-title" style={{ marginBottom: '0.5rem' }}>
              DOVE POSSIAMO CONTATTARTI?
            </h2>
            <p className="form-intro">
              Inserisci i tuoi recapiti per vedere subito il risultato del quiz.
            </p>

            <div className="form-group">
              <label className="form-label" htmlFor="quiz-nome">Nome</label>
              <input
                id="quiz-nome"
                type="text"
                name="nome"
                autoComplete="given-name"
                className="form-input"
                placeholder="Es. Marco"
                value={formData.nome}
                onChange={handleFormChange}
              />
              {formErrors.nome && <span className="error-text">{formErrors.nome}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="quiz-email">Email</label>
              <input
                id="quiz-email"
                type="email"
                name="email"
                autoComplete="email"
                className="form-input"
                placeholder="nome@email.it"
                value={formData.email}
                onChange={handleFormChange}
              />
              {formErrors.email && <span className="error-text">{formErrors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="quiz-telefono">Telefono</label>
              <input
                id="quiz-telefono"
                type="tel"
                name="telefono"
                autoComplete="tel"
                className="form-input"
                placeholder="+39 333 123 4567"
                value={formData.telefono}
                onChange={handleFormChange}
              />
              {formErrors.telefono && <span className="error-text">{formErrors.telefono}</span>}
            </div>

            {submitError && (
              <div className="submit-error-box" role="alert">
                <p>{submitError}</p>
                <a
                  href={WHATSAPP_QUIZ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ marginTop: '0.75rem' }}
                >
                  <WhatsAppDarkIcon />
                  <span>SCRIVICI SU WHATSAPP</span>
                </a>
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'INVIO IN CORSO...' : 'VEDI IL RISULTATO'}
            </button>

            <div className="privacy-mini-wrap">
              <a
                href="/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="privacy-mini-link"
              >
                Informativa privacy
              </a>
            </div>
          </form>
        )}

        {screen === 8 && (
          <div className="result-wrapper">
            <div className="result-card">
              <div className="score-header">
                <div className="score-row">
                  <span className="score-label">Il tuo punteggio è:</span>
                  <span className="score-number">{score}/100</span>
                </div>
                <div className="score-track">
                  <div className="score-fill" style={{ width: `${score}%` }}></div>
                </div>
              </div>

              <h1 className="result-heading">
                Hai la base. Ora ti serve la direzione.
              </h1>

              <p className="profile-desc">
                Con il fornitore giusto e un metodo smetti di andare a tentativi: sai cosa comprare, come presentarlo e come venderlo.
              </p>

              <p className="profile-desc profile-desc-strong">
                Raccontaci da dove parti e ti diciamo qual è la prima cosa da fare.
              </p>
            </div>

            <div className="cta-stack">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                PARLA CON NOI ↗
              </a>

              <a
                href={WHATSAPP_QUIZ_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppDarkIcon />
                <span>SCRIVICI SU WHATSAPP</span>
              </a>
            </div>

            <div className="recap-section">
              <p className="recap-eyebrow">Esplora sul sito</p>

              <a href={`${SITE_BASE}/fornitori`} className="recap-card">
                <img
                  src="/ecosistema/fornitori-reale.webp"
                  alt="Merce reale dei fornitori"
                  className="recap-wide-img"
                  loading="lazy"
                />
                <div className="recap-bar">
                  <span className="recap-caption">Merce reale dei fornitori</span>
                  <span className="recap-action">Vedi i pack →</span>
                </div>
              </a>

              <a href={`${SITE_BASE}/#video`} className="recap-card">
                <div className="recap-pair">
                  <img
                    src="/videos/dicono/thumb-2.jpg"
                    alt="Testimonianza studente Resellife"
                    className="recap-pair-img"
                    loading="lazy"
                  />
                  <img
                    src="/videos/dicono/thumb-5.jpg"
                    alt="Testimonianza community Resellife"
                    className="recap-pair-img"
                    loading="lazy"
                  />
                </div>
                <div className="recap-bar">
                  <span className="recap-caption">Dicono di noi</span>
                  <span className="recap-action">Guarda le storie →</span>
                </div>
              </a>

              <a href={`${SITE_BASE}/fornitori#manuale-vinted`} className="recap-row-card">
                <img
                  src="/ecosistema/guide.webp"
                  alt="Manuale Vinted 2026"
                  className="recap-row-img"
                  loading="lazy"
                />
                <div className="recap-row-text">
                  <span className="recap-caption">Manuale Vinted 2026</span>
                  <span className="recap-sub">Guida operativa per vendere con metodo</span>
                </div>
                <span className="recap-action">Scopri →</span>
              </a>
            </div>

            <div className="result-bottom-grid">
              <a href={SITE_BASE} className="btn-site-solid">
                ← Torna al sito
              </a>
              <button type="button" onClick={handleResetQuiz} className="btn-reset-outline">
                ↺ Rifai il quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
