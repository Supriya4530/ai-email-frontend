import { useState } from 'react';
import axios from 'axios';

function App() {
  const [recipients, setRecipients] = useState('');
  const [prompt, setPrompt] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [status, setStatus] = useState('');

  const backendUrl = "https://ai-email-backend-production.up.railway.app";

  const generateEmail = async () => {
    try {
      const res = await axios.post(`${backendUrl}/generate-email`, { prompt });
      setEmailBody(res.data.email);
    } catch (err) {
      setStatus('Failed to generate email');
    }
  };

  const sendEmail = async () => {
    try {
      const res = await axios.post(`${backendUrl}/send-email`, {
        recipients,
        content: emailBody,
      });
      setStatus(res.data.message);
    } catch (err) {
      setStatus('Failed to send email');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2>🧠 AI Email Sender</h2>
      <input
        placeholder="Recipients (comma separated)"
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <textarea
        placeholder="Prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: '100%', height: '100px', marginBottom: '1rem' }}
      />
      <button onClick={generateEmail}>Generate Email</button>
      <textarea
        value={emailBody}
        onChange={(e) => setEmailBody(e.target.value)}
        style={{ width: '100%', height: '200px', margin: '1rem 0' }}
      />
      <button onClick={sendEmail}>Send Email</button>
      <p>{status}</p>
    </div>
  );
}

export default App;
