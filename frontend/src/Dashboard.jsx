import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Aqui no futuro podemos limpar o Token JWT do localStorage
    navigate('/');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#111217', fontFamily: "'Open Sans', sans-serif" }}>
      
      {/* Cabeçalho */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', backgroundColor: '#181b1f', borderBottom: '1px solid #2c3235' }}>
        <h1 style={{ color: '#e0e0e0', fontSize: '24px', margin: 0, fontWeight: '600' }}>Plataforma de Redes - VM2</h1>
        <button 
          onClick={handleLogout} 
          style={{ backgroundColor: '#ff5252', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', transition: '0.2s' }}
        >
          Sair
        </button>
      </header>

      {/* Conteúdo Principal - Apenas Grafana Expandido */}
      <main style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, backgroundColor: '#181b1f', borderRadius: '8px', overflow: 'hidden', border: '1px solid #2c3235', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}>
          <iframe
            src="http://10.10.2.22:3000/d/c17d859a-4d1c-4e22-8908-19348de86f8d/teste?orgId=1&kiosk"
            width="100%"
            height="100%"
            style={{ border: 'none', display: 'block' }}
            title="Grafana"
          />
        </div>
      </main>

    </div>
  )
}

export default Dashboard
