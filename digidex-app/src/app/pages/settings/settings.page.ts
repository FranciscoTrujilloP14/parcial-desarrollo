import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage implements OnInit {
  isDarkMode: boolean = false;
  notificationsEnabled: boolean = true;
  autoRefresh: boolean = false;
  refreshInterval: number = 5;

  constructor() {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    // Cargar configuraciones guardadas del localStorage
    const darkMode = localStorage.getItem('darkMode');
    const notifications = localStorage.getItem('notifications');
    const autoRefresh = localStorage.getItem('autoRefresh');
    const interval = localStorage.getItem('refreshInterval');

    if (darkMode) this.isDarkMode = JSON.parse(darkMode);
    if (notifications) this.notificationsEnabled = JSON.parse(notifications);
    if (autoRefresh) this.autoRefresh = JSON.parse(autoRefresh);
    if (interval) this.refreshInterval = parseInt(interval, 10);
  }

  onDarkModeChange(): void {
    localStorage.setItem('darkMode', JSON.stringify(this.isDarkMode));
  }

  onNotificationsChange(): void {
    localStorage.setItem('notifications', JSON.stringify(this.notificationsEnabled));
  }

  onAutoRefreshChange(): void {
    localStorage.setItem('autoRefresh', JSON.stringify(this.autoRefresh));
  }

  onRefreshIntervalChange(): void {
    localStorage.setItem('refreshInterval', this.refreshInterval.toString());
  }

  resetSettings(): void {
    this.isDarkMode = false;
    this.notificationsEnabled = true;
    this.autoRefresh = false;
    this.refreshInterval = 5;

    localStorage.removeItem('darkMode');
    localStorage.removeItem('notifications');
    localStorage.removeItem('autoRefresh');
    localStorage.removeItem('refreshInterval');
  }
}
