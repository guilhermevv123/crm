
import { SecurityLog } from '../types';

/**
 * Sanitizes input string to prevent XSS attacks.
 * Replaces dangerous characters with HTML entities.
 */
export const sanitizeInput = (str: string): string => {
  return str.replace(/[&<>"'/]/g, (char) => {
    const map: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;',
    };
    return map[char];
  });
};

/**
 * Validates if the current user has permission to export data.
 * (Mock implementation - connect to RBAC system in production)
 */
export const validateExportPermission = (userRole: string): boolean => {
  const allowedRoles = ['admin', 'manager'];
  return allowedRoles.includes(userRole);
};

/**
 * Logs security events to a centralized or local log.
 */
export const logSecurityEvent = (action: string, details: string) => {
  const log: SecurityLog = {
    id: crypto.randomUUID(),
    action,
    user: 'current_user', // Replace with actual user ID
    timestamp: Date.now(),
    details
  };
  console.log('[SECURITY AUDIT]', log);
  // In production, send this to a secure logging endpoint
};

/**
 * Securely triggers a CSV download, ensuring content type and headers are correct.
 */
export const secureDownload = (filename: string, content: string) => {
  // Sanitize filename
  const safeFilename = filename.replace(/[^a-z0-9_\-]/gi, '_');
  
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${safeFilename}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
