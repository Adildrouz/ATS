'use client';

import { useState, useEffect } from 'react';

interface ProtectedEmailProps {
  className?: string;
  showIcon?: boolean;
  linkClassName?: string;
}

export default function ProtectedEmail({ className, showIcon = false, linkClassName }: ProtectedEmailProps) {
  const [email, setEmail] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Decode l'email de manière sécurisée côté client
    const user = 'hi';
    const domain = 'coden.lu';
    const fullEmail = `${user}@${domain}`;
    
    setEmail(fullEmail);
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return (
      <span className={className}>
        {showIcon && '📧 '}Chargement...
      </span>
    );
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${email}`;
  };

  return (
    <span className={className}>
      {showIcon && '📧 '}
      <button
        onClick={handleClick}
        className={linkClassName || "text-blue-600 hover:text-blue-800 underline cursor-pointer"}
        title="Envoyer un email"
      >
        {email}
      </button>
    </span>
  );
}

// Version texte seulement (sans lien cliquable)
export function ProtectedEmailText({ className }: { className?: string }) {
  const [email, setEmail] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const user = 'hi';
    const domain = 'coden.lu';
    const fullEmail = `${user}@${domain}`;
    
    setEmail(fullEmail);
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return <span className={className}>Chargement...</span>;
  }

  return <span className={className}>{email}</span>;
} 