import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ManagerSettingsConfigurationNotificationPreferences from '../manager_settings_configuration_components/ManagerSettingsConfigurationNotificationPreferences';

describe('Manager notification preferences accessible controls', () => {
  it('names every switch and retains the existing preference update callback', () => {
    const notifications = { sos: true, complaints: false, rent: true };
    const setNotifications = vi.fn();
    render(<ManagerSettingsConfigurationNotificationPreferences notifications={notifications} setNotifications={setNotifications} />);
    expect(screen.getByRole('checkbox', { name: 'SOS Alerts (SMS & App)' })).toHaveProperty('checked', true);
    expect(screen.getByRole('checkbox', { name: 'Rent Payment Received' })).toHaveProperty('checked', true);
    fireEvent.click(screen.getByRole('checkbox', { name: 'New Complaints' }));
    expect(setNotifications).toHaveBeenCalledTimes(1);
    expect(setNotifications).toHaveBeenCalledWith({ ...notifications, complaints: true });
  });
});
