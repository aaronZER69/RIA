import React, { useState } from 'react';
import { AlertCircle, CheckCircle, FileText, Shield, Database, BarChart3, Download, ArrowRight, Home, Info } from 'lucide-react';

const RIACheckGo = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [companyData, setCompanyData] = useState({
    companyName: '',
    sector: '',
    aiName: '',
    aiDescription: '',
    aiPurpose: ''
  });
  const [answers, setAnswers] = useState({});
  const [riskLevel, setRiskLevel] = useState(null);
  const [conformityScore, setConformityScore] = useState(0);

  const questions = [
    {
      id: 'q1',
      text: "Votre système d'IA est-il destiné à manipuler le comportement humain de manière subliminale ?",
      category: 'interdiction',
      weight: 100
    },
    {
      id: 'q2',
      text: "Votre système d'IA exploite-t-il les vulnérabilités liées à l'âge ou au handicap ?",
      category: 'interdiction',
      weight: 100
    },
    {
      id: 'q3',
      text: "Votre système d'IA est-il utilisé pour l'identification biométrique en temps réel dans des espaces publics ?",
      category: 'haut-risque',
      weight: 95
    },
    {
      id: 'q4',
      text: "Votre système d'IA est-il destiné à évaluer la fiabilité des preuves dans le cadre de l'administration de la justice ?",
      category: 'haut-risque',
      weight: 90
    },
    {
      id: 'q5',
      text: "Votre système d'IA est-il utilisé pour le recrutement ou l'évaluation des performances des employés ?",
      category: 'haut-risque',
      weight: 85
    },
    {
      id: 'q6',
      text: "Votre système d'IA est-il utilisé pour évaluer l'accès aux services essentiels (crédit, assurance, éducation) ?",
      category: 'haut-risque',
      weight: 85
    },
    {
      id: 'q7',
      text: "Avez-vous mis en place un système de gestion des risques continu ?",
      category: 'conformité',
      weight: 80
    },
    {
      id: 'q8',
      text: "Vos données d'entraînement sont-elles documentées (origine, qualité, biais potentiels) ?",
      category: 'conformité',
      weight: 75
    },
    {
      id: 'q9',
      text: "Disposez-vous d'une documentation technique complète de votre système d'IA ?",
      category: 'conformité',
      weight: 70
    },
    {
      id: 'q10',
      text: "Votre système d'IA dispose-t-il d'un système de journalisation (logs) automatique ?",
      category: 'conformité',
      weight: 65
    },
    {
      id: 'q11',
      text: "Avez-vous mis en place une surveillance post-mise sur le marché ?",
      category: 'conformité',
      weight: 60
    },
    {
      id: 'q12',
      text: "Les utilisateurs sont-ils informés qu'ils interagissent avec un système d'IA ?",
      category: 'transparence',
      weight: 55
    }
  ];

  const calculateRiskAndScore = () => {
    let score = 0;
    let totalWeight = 0;
    let hasInterdiction = false;
    let hautRisqueCount = 0;

    questions.forEach(q => {
      const answer = answers[q.id];
      if (answer !== undefined) {
        totalWeight += q.weight;
        
        if (q.category === 'interdiction' && answer === 'oui') {
          hasInterdiction = true;
        }
        
        if (q.category === 'haut-risque' && answer === 'oui') {
          hautRisqueCount++;
        }
        
        if (q.category === 'conformité' && answer === 'oui') {
          score += q.weight;
        } else if (q.category === 'transparence' && answer === 'oui') {
          score += q.weight;
        }
      }
    });

    const finalScore = totalWeight > 0 ? Math.round((score / totalWeight) * 100) : 0;
    setConformityScore(finalScore);

    if (hasInterdiction) {
      setRiskLevel('inacceptable');
    } else if (hautRisqueCount >= 2) {
      setRiskLevel('élevé');
    } else if (hautRisqueCount === 1) {
      setRiskLevel('limité');
    } else {
      setRiskLevel('minimal');
    }

    setCurrentStep('results');
  };

  const getRiskColor = (level) => {
    switch(level) {
      case 'inacceptable': return 'bg-red-100 border-red-500 text-red-900';
      case 'élevé': return 'bg-orange-100 border-orange-500 text-orange-900';
      case 'limité': return 'bg-yellow-100 border-yellow-500 text-yellow-900';
      case 'minimal': return 'bg-green-100 border-green-500 text-green-900';
      default: return 'bg-gray-100 border-gray-500 text-gray-900';
    }
  };

  const getRiskRecommendations = () => {
    switch(riskLevel) {
      case 'inacceptable':
        return {
          title: '🚫 Risque Inacceptable',
          description: 'Votre système d\'IA entre dans la catégorie des pratiques interdites par le RIA (Article 5).',
          actions: [
            'Interdiction totale de mise sur le marché',
            'Cesser immédiatement le développement ou l\'utilisation',
            'Revoir complètement la conception du système',
            'Consultation juridique obligatoire'
          ]
        };
      case 'élevé':
        return {
          title: '⚠️ Risque Élevé',
          description: 'Votre système nécessite une conformité stricte avec le Titre III du RIA.',
          actions: [
            'Mettre en place un système de gestion des risques (Article 9)',
            'Documenter la qualité des données d\'entraînement (Article 10)',
            'Créer une documentation technique complète (Article 11, Annexe IV)',
            'Implémenter un système de journalisation robuste (Article 12)',
            'Réaliser une évaluation de conformité (Articles 17-19)',
            'Enregistrer le système dans le registre UE (Article 51)'
          ]
        };
      case 'limité':
        return {
          title: '⚡ Risque Limité',
          description: 'Votre système requiert principalement des obligations de transparence.',
          actions: [
            'Informer les utilisateurs de l\'interaction avec une IA',
            'Documenter les capacités et limitations du système',
            'Mettre en place des mesures de transparence (Titre IV)',
            'Assurer la traçabilité des décisions'
          ]
        };
      default:
        return {
          title: '✅ Risque Minimal',
          description: 'Votre système présente un faible niveau de risque.',
          actions: [
            'Appliquer les bonnes pratiques de développement IA',
            'Maintenir une documentation de base',
            'Rester informé des évolutions réglementaires',
            'Envisager une certification volontaire pour valoriser la qualité'
          ]
        };
    }
  };

  const generatePDFReport = () => {
    const recommendations = getRiskRecommendations();
    const report = `
===========================================
RIA CHECK & GO - RAPPORT DE CONFORMITÉ
===========================================

ENTREPRISE: ${companyData.companyName}
SECTEUR: ${companyData.sector}
DATE: ${new Date().toLocaleDateString('fr-FR')}

-------------------------------------------
SYSTÈME D'IA ÉVALUÉ
-------------------------------------------
Nom: ${companyData.aiName}
Description: ${companyData.aiDescription}
Objectif: ${companyData.aiPurpose}

-------------------------------------------
RÉSULTATS DE L'ÉVALUATION
-------------------------------------------
Niveau de Risque: ${riskLevel?.toUpperCase()}
Score de Conformité: ${conformityScore}%

-------------------------------------------
CLASSIFICATION
-------------------------------------------
${recommendations.description}

-------------------------------------------
ACTIONS RECOMMANDÉES
-------------------------------------------
${recommendations.actions.map((action, i) => `${i + 1}. ${action}`).join('\n')}

-------------------------------------------
RÉPONSES AU QUESTIONNAIRE
-------------------------------------------
${questions.map(q => `
${q.text}
Réponse: ${answers[q.id] === 'oui' ? 'OUI' : answers[q.id] === 'non' ? 'NON' : 'Non répondu'}
`).join('\n')}

-------------------------------------------
PROCHAINES ÉTAPES
-------------------------------------------
1. Analyser les actions recommandées
2. Établir un plan d'action de conformité
3. Contacter un expert RIA pour un accompagnement
4. Prévoir un budget et un calendrier de mise en conformité

-------------------------------------------
CONTACT
-------------------------------------------
Pour obtenir un devis personnalisé et un accompagnement
expert, contactez-nous:
Email: contact@ria-checkgo.eu
Téléphone: +33 1 23 45 67 89

Ce rapport a été généré automatiquement par RIA Check & Go.
Il constitue une première évaluation et ne remplace pas
un audit complet par des experts certifiés.
===========================================
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RIA_Report_${companyData.companyName.replace(/\s/g, '_')}_${new Date().getTime()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderWelcome = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <Shield className="w-20 h-20 mx-auto text-indigo-600 mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">RIA Check & Go</h1>
          <p className="text-xl text-gray-600">Votre assistant de conformité au Règlement IA</p>
        </div>

        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 mb-6">
          <div className="flex items-start">
            <Info className="w-6 h-6 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-indigo-900 mb-1">Bienvenue !</h3>
              <p className="text-sm text-indigo-800">
                Cette application vous guide dans l'évaluation de votre conformité au Règlement européen sur l'Intelligence Artificielle (RIA/AI Act).
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-start">
            <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-gray-900">Classification automatique</h4>
              <p className="text-sm text-gray-600">Déterminez le niveau de risque de votre système d'IA</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-gray-900">Évaluation de conformité</h4>
              <p className="text-sm text-gray-600">Obtenez un score et des recommandations personnalisées</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-gray-900">Rapport PDF détaillé</h4>
              <p className="text-sm text-gray-600">Téléchargez votre rapport de conformité complet</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setCurrentStep('company-info')}
          className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center"
        >
          Commencer l'évaluation
          <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );

  const renderCompanyInfo = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Informations sur votre entreprise</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nom de l'entreprise *
              </label>
              <input
                type="text"
                value={companyData.companyName}
                onChange={(e) => setCompanyData({...companyData, companyName: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Ex: InnovTech Solutions"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Secteur d'activité *
              </label>
              <select
                value={companyData.sector}
                onChange={(e) => setCompanyData({...companyData, sector: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Sélectionnez un secteur</option>
                <option value="Santé">Santé</option>
                <option value="Finance">Finance</option>
                <option value="Ressources Humaines">Ressources Humaines</option>
                <option value="Justice">Justice</option>
                <option value="Éducation">Éducation</option>
                <option value="Sécurité">Sécurité</option>
                <option value="Transport">Transport</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nom du système d'IA *
              </label>
              <input
                type="text"
                value={companyData.aiName}
                onChange={(e) => setCompanyData({...companyData, aiName: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Ex: RecruIT AI"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description du système *
              </label>
              <textarea
                value={companyData.aiDescription}
                onChange={(e) => setCompanyData({...companyData, aiDescription: e.target.value})}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Décrivez brièvement votre système d'IA..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Objectif principal *
              </label>
              <textarea
                value={companyData.aiPurpose}
                onChange={(e) => setCompanyData({...companyData, aiPurpose: e.target.value})}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Quel est l'objectif de votre système d'IA ?"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => setCurrentStep('welcome')}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Retour
            </button>
            <button
              onClick={() => {
                if (companyData.companyName && companyData.sector && companyData.aiName && companyData.aiDescription && companyData.aiPurpose) {
                  setCurrentStep('questionnaire');
                } else {
                  alert('Veuillez remplir tous les champs obligatoires');
                }
              }}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              Suivant
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderQuestionnaire = () => {
    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Questionnaire de diagnostic</h2>
              <p className="text-gray-600 mb-4">Répondez aux questions suivantes pour évaluer la conformité de votre système d'IA</p>
              
              <div className="bg-gray-200 rounded-full h-3 mb-2">
                <div
                  className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 text-right">
                {answeredCount} / {questions.length} questions répondues
              </p>
            </div>

            <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
              {questions.map((question, index) => (
                <div key={question.id} className="border border-gray-200 rounded-lg p-5 hover:border-indigo-300 transition-colors">
                  <div className="flex items-start mb-3">
                    <span className="bg-indigo-100 text-indigo-700 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-gray-900 font-medium">{question.text}</p>
                  </div>
                  
                  <div className="flex gap-3 ml-11">
                    <button
                      onClick={() => setAnswers({...answers, [question.id]: 'oui'})}
                      className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                        answers[question.id] === 'oui'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Oui
                    </button>
                    <button
                      onClick={() => setAnswers({...answers, [question.id]: 'non'})}
                      className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                        answers[question.id] === 'non'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Non
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setCurrentStep('company-info')}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Retour
              </button>
              <button
                onClick={() => {
                  if (Object.keys(answers).length === questions.length) {
                    calculateRiskAndScore();
                  } else {
                    alert('Veuillez répondre à toutes les questions');
                  }
                }}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center"
              >
                Voir les résultats
                <BarChart3 className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const recommendations = getRiskRecommendations();

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Résultats de votre évaluation</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className={`border-l-4 rounded-lg p-6 ${getRiskColor(riskLevel)}`}>
                <h3 className="text-xl font-bold mb-2">{recommendations.title}</h3>
                <p className="text-sm">{recommendations.description}</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-indigo-900 mb-2">Score de Conformité</h3>
                <div className="flex items-end">
                  <span className="text-5xl font-bold text-indigo-600">{conformityScore}</span>
                  <span className="text-2xl text-indigo-600 mb-2">/100</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${conformityScore}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <FileText className="w-6 h-6 mr-2 text-indigo-600" />
                Actions recommandées
              </h3>
              <ul className="space-y-3">
                {recommendations.actions.map((action, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-indigo-100 text-indigo-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-bold text-indigo-900 mb-3">Besoin d'aide ?</h3>
              <p className="text-indigo-800 mb-4">
                Nos experts RIA peuvent vous accompagner dans votre mise en conformité avec un audit détaillé et un plan d'action personnalisé.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                  Demander un devis
                </button>
                <button className="bg-white text-indigo-600 border border-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
                  Contacter un expert
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setCurrentStep('welcome');
                  setAnswers({});
                  setRiskLevel(null);
                  setConformityScore(0);
                  setCompanyData({
                    companyName: '',
                    sector: '',
                    aiName: '',
                    aiDescription: '',
                    aiPurpose: ''
                  });
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center"
              >
                <Home className="w-5 h-5 mr-2" />
                Nouvelle évaluation
              </button>
              <button
                onClick={generatePDFReport}
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Télécharger le rapport
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {currentStep === 'welcome' && renderWelcome()}
      {currentStep === 'company-info' && renderCompanyInfo()}
      {currentStep === 'questionnaire' && renderQuestionnaire()}
      {currentStep === 'results' && renderResults()}
    </div>
  );
};

export default RIACheckGo;