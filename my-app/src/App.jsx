import React, { useState, useEffect } from 'react';
import '../app.jsx';

const RIACheckGo = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [systemData, setSystemData] = useState({
    name: '',
    description: '',
    objective: '',
    domain: '',
    riskLevel: null,
    responses: {},
    dataQuality: {},
    technicalDoc: {},
    logs: []
  });

  const renderWelcomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            RIA Check & Go
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Plateforme de Conformité au Règlement sur l'IA
          </p>
        </div>
        <button
          onClick={() => setCurrentStep('system-info')}
          className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2"
        >
          Commencer l'évaluation
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {renderWelcomeScreen()}
    </div>
  );
};

export default RIACheckGo;
