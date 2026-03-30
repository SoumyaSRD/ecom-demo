import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterPipe',
  standalone: false,
  pure: true
})
export class FilterPipe implements PipeTransform {
  transform<T>(list: T[], searchedValue: string): T[] {
    console.log("FilterPipe called");

    if (!list || !searchedValue) return list;

    const search = searchedValue.toLowerCase();

    return list.filter(item => {

      if (typeof item === 'string') {
        return item.toLowerCase().includes(search);
      }

      return JSON.stringify(item)
        .toLowerCase()
        .includes(search);

    });

  }


}
