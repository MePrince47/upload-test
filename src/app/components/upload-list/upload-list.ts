import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { UploadData, UploadService } from '../../services/upload';

@Component({
  selector: 'app-upload-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload-list.html',
  styleUrls: ['./upload-list.scss']
})
export class UploadListComponent implements OnInit {

  uploads$!: Observable<UploadData[]>;
  filteredUploads$!: Observable<UploadData[]>;
  dataTypes$!: Observable<string[]>; // pour la liste dynamique des types
  loading = true;

  private searchTerm = new BehaviorSubject<string>('');
  private dateFilter = new BehaviorSubject<string>(''); // format : "27.10.2025"
  private typeFilter = new BehaviorSubject<string>('');
  private sortState = new BehaviorSubject<{ column: string, direction: 'asc' | 'desc' }>({
    column: '',
    direction: 'asc'
  });

  constructor(private uploadService: UploadService) {}

  ngOnInit(): void {
    this.uploads$ = this.uploadService.getUploads().pipe(
      tap(() => this.loading = false)
    );

    // Extraire dynamiquement les types uniques
    this.dataTypes$ = this.uploads$.pipe(
      map(uploads => Array.from(new Set(uploads.map(u => u.typeDonnees))))
    );

    this.filteredUploads$ = combineLatest([
      this.uploads$,
      this.searchTerm,
      this.dateFilter,
      this.typeFilter,
      this.sortState
    ]).pipe(
      map(([uploads, term, date, type, sort]) => {
        let result = uploads
          .filter(u => u.source.toLowerCase().includes(term.toLowerCase()))
          .filter(u => !date || u.dateHeure.startsWith(date))
          .filter(u => !type || u.typeDonnees === type);

        if (sort.column) {
          result = [...result].sort((a: any, b: any) => {
            let valA = a[sort.column];
            let valB = b[sort.column];

            // Gestion du tri des dates 
            if (sort.column === 'dateHeure') {
              valA = valA.split(' ')[0].split('.').reverse().join('-'); // "27.10.2025" => "2025-10-27"
              valB = valB.split(' ')[0].split('.').reverse().join('-');
            }

            // Tri numérique
            if (typeof valA === 'number' && typeof valB === 'number') {
              return sort.direction === 'asc' ? valA - valB : valB - valA;
            }

            // Tri texte
            return sort.direction === 'asc'
              ? String(valA).localeCompare(String(valB))
              : String(valB).localeCompare(String(valA));
          });
        }

        return result;
      })
    );
  }

  onSearch(event: any) {
    this.searchTerm.next(event.target.value);
  }

  onDateChange(event: any) {
    if (!event.target.value) {
      this.dateFilter.next('');
      return;
    }
    // Format de la date : "yyyy-mm-dd" => "dd.mm.yyyy"
    const [year, month, day] = event.target.value.split('-');
    this.dateFilter.next(`${day}.${month}.${year}`);
  }

  onTypeChange(event: any) {
    this.typeFilter.next(event.target.value);
  }

  onSort(column: string) {
    const current = this.sortState.value;
    if (current.column === column) {
      this.sortState.next({
        column,
        direction: current.direction === 'asc' ? 'desc' : 'asc'
      });
    } else {
      this.sortState.next({ column, direction: 'asc' });
    }
  }

  get sortColumn() {
    return this.sortState.value.column;
  }

  get sortDirection() {
    return this.sortState.value.direction;
  }

  resetFilters() {
  this.searchTerm.next('');
  this.dateFilter.next('');
  this.typeFilter.next('');
  
  // Réinitialiser aussi le HTML pour que les champs visuels se vident
  const dateInput = document.getElementById('period') as HTMLInputElement;
  if (dateInput) dateInput.value = '';

  const typeSelect = document.getElementById('dataType') as HTMLSelectElement;
  if (typeSelect) typeSelect.value = '';
}

}
