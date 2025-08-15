
import { Component, Host, h, Prop, State, Event, EventEmitter } from "@stencil/core";

@Component({
  tag: "ui-data-table",
  styleUrl: "ui-data-table.css",
  shadow: true,
})
export class UiDataTable {
  @Prop() columns: Array<{key: string, label: string, sortable?: boolean}> = [];
  @Prop() data: Array<any> = [];
  @Prop() loading: boolean = false;
  @Prop() selectable: boolean = false;
  @State() sortColumn: string;
  @State() sortDirection: "asc" | "desc" = "asc";
  @State() selectedRows: Set<number> = new Set();
  @Event() rowSelect: EventEmitter<any>;
  @Event() columnSort: EventEmitter<{column: string, direction: string}>;

  private handleSort = (column: string) => {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
    } else {
      this.sortColumn = column;
      this.sortDirection = "asc";
    }
    this.columnSort.emit({ column, direction: this.sortDirection });
  };

  private toggleRowSelection = (index: number) => {
    const newSelected = new Set(this.selectedRows);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    this.selectedRows = newSelected;
    this.rowSelect.emit(Array.from(newSelected).map(i => this.data[i]));
  };

  render() {
    return (
      <Host>
        <div class="table-container">
          {this.loading && (
            <div class="table__loading">
              <ui-spinner size="large"></ui-spinner>
              <span>Loading data...</span>
            </div>
          )}
          
          <table class="table">
            <thead>
              <tr>
                {this.selectable && <th class="table__select-col"></th>}
                {this.columns.map(col => (
                  <th class={`table__header ${col.sortable ? "table__header--sortable" : ""}`}>
                    <div class="table__header-content" onClick={() => col.sortable && this.handleSort(col.key)}>
                      <span>{col.label}</span>
                      {col.sortable && (
                        <ui-icon 
                          name={this.sortColumn === col.key ? (this.sortDirection === "asc" ? "arrow-up" : "arrow-down") : "sort"} 
                          size="small"
                        ></ui-icon>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {this.data.map((row, index) => (
                <tr class={`table__row ${this.selectedRows.has(index) ? "table__row--selected" : ""}`}>
                  {this.selectable && (
                    <td class="table__select-col">
                      <input 
                        type="checkbox" 
                        checked={this.selectedRows.has(index)}
                        onChange={() => this.toggleRowSelection(index)}
                      />
                    </td>
                  )}
                  {this.columns.map(col => (
                    <td class="table__cell">
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {this.data.length === 0 && !this.loading && (
            <div class="table__empty">
              <ui-icon name="inbox" size="large" color="#9ca3af"></ui-icon>
              <p>No data available</p>
            </div>
          )}
        </div>
      </Host>
    );
  }
}
