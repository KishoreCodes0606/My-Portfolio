import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer class="footer">
      <div class="container footer-content">
        <p>&copy; {new Date().getFullYear()} Utsav Kishore Ojha. All Rights Reserved.</p>
        <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          Designed & Built with <Heart size={16} fill="#EF4444" color="#EF4444" />
        </p>
      </div>
    </footer>
  );
}
