import { useState } from 'react';
import RoleSelection from './components/RoleComponents';
import FreelancerForm from './components/FreelancerFirstForm';
import ClientForm from './components/ClientForm';
import './App.css'; 

export default function App() {
  const [currentStep, setCurrentStep] = useState('role-selection');

  const [freelancerData, setFreelancerData] = useState({
    fullName: '', emailOrPhone: '', identityCard: null, identityCardName: '',
    projectProposal: null, projectProposalName: '', email: '', phone: '',
    bankAccount: '', bankName: '', password: '', confirmPassword: '', location: ''
  });

  const [clientData, setClientData] = useState({
    firstName: '', lastName: '', phone: '', email: '', password: '', confirmPassword: ''
  });

  const handleReset = () => {
    setFreelancerData({
      fullName: '', emailOrPhone: '', identityCard: null, identityCardName: '',
      projectProposal: null, projectProposalName: '', email: '', phone: '',
      bankAccount: '', bankName: '', password: '', confirmPassword: '', location: ''
    });
    setClientData({
      firstName: '', lastName: '', phone: '', email: '', password: '', confirmPassword: ''
    });
    setCurrentStep('role-selection');
  };

  return (
    <div className="app-container blueprint-grid">
      <div className="bg-triangle-1" />
      <div className="bg-triangle-2" />

      <div className="card-wrapper">
        {currentStep === 'role-selection' && (
          <RoleSelection 
            onSelectFreelancer={() => setCurrentStep('freelancer')}
            onSelectClient={() => setCurrentStep('client')}
          />
        )}

        {currentStep === 'freelancer' && (
          <FreelancerForm 
            data={freelancerData}
            setData={setFreelancerData}
            onBack={() => setCurrentStep('role-selection')}
            onSubmitSuccess={() => setCurrentStep('success')}
          />
        )}

        {currentStep === 'client' && (
          <ClientForm 
            data={clientData}
            setData={setClientData}
            onBack={() => setCurrentStep('role-selection')}
            onSubmitSuccess={() => setCurrentStep('success')}
          />
        )}

        {currentStep === 'success' && (
          <div className="success-container">
            <h2 className="success-title">REGISTRATION SUCCESS!</h2>
            <p className="success-desc">
              Selamat! Akun FreeLanZ Anda berhasil dibuat. Silakan periksa email Anda untuk verifikasi lebih lanjut dan mulailah perjalanan karir Anda!
            </p>
            <button onClick={handleReset} className="btn-home">
              Kembali ke Menu Utama
            </button>
          </div>
        )}
      </div>
    </div>
  );
}