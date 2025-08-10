import React from 'react';

export default function Adress() {
  return (
    <div className="map-container" style={{ width: '100%', marginTop: '40px' }}>
      <h1 style={{
        textAlign: 'center',
        fontSize: '2rem',
        marginBottom: '20px',
        color: '#222',
        fontWeight: 'bold',
      }}>
        Наш адрес
      </h1>
      <iframe
        title="Аптека на карте"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51661.61314346691!2d72.73459184421095!3d40.50669493788309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bdac18c5476513%3A0x24510a9d5b515670!2z0J3QtdC80LDQvQ!5e0!3m2!1sru!2skg!4v1752057434590!5m2!1sru!2skg"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
