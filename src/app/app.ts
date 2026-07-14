import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { SearchBar } from './components/search-bar/search-bar';
import { Categories } from './components/categories/categories';
import { FilterTabs } from './components/filter-tabs/filter-tabs';
import { AppointmentList } from './components/appointment-list/appointment-list';
import { FloatingButton } from './components/floating-button/floating-button';
import { BottomNavigation } from './components/bottom-navigation/bottom-navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, SearchBar, Categories, FilterTabs, AppointmentList, FloatingButton, BottomNavigation],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('agenda-app');
}
