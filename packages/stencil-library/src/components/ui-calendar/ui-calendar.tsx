
import { Component, Host, h, Prop, State, Event, EventEmitter } from "@stencil/core";

@Component({
  tag: "ui-calendar",
  styleUrl: "ui-calendar.css",
  shadow: true,
})
export class UiCalendar {
  @Prop() selectedDate: Date = new Date();
  @Prop() events: Array<{id: string, title: string, date: Date, type?: string}> = [];
  @Prop() minDate: Date;
  @Prop() maxDate: Date;
  @State() currentMonth: Date = new Date();
  @State() viewType: "month" | "week" | "day" = "month";
  @Event() dateSelect: EventEmitter<Date>;
  @Event() eventClick: EventEmitter<any>;

  private monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  private dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  private changeMonth = (delta: number) => {
    const newMonth = new Date(this.currentMonth);
    newMonth.setMonth(newMonth.getMonth() + delta);
    this.currentMonth = newMonth;
  };

  private selectDate = (date: Date) => {
    this.selectedDate = date;
    this.dateSelect.emit(date);
  };

  private isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  private isSameDay = (date1: Date, date2: Date) => {
    return date1.toDateString() === date2.toDateString();
  };

  private getMonthDays = () => {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push(date);
    }
    return days;
  };

  private getEventsForDate = (date: Date) => {
    return this.events.filter(event => 
      this.isSameDay(new Date(event.date), date)
    );
  };

  private isDisabled = (date: Date) => {
    if (this.minDate && date < this.minDate) return true;
    if (this.maxDate && date > this.maxDate) return true;
    return false;
  };

  render() {
    const monthDays = this.getMonthDays();

    return (
      <Host>
        <div class="calendar">
          <div class="calendar__header">
            <div class="calendar__nav">
              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="chevron-left"
                onClick={() => this.changeMonth(-1)}
              ></ui-button-enhanced>
              
              <h2 class="calendar__month-year">
                {this.monthNames[this.currentMonth.getMonth()]} {this.currentMonth.getFullYear()}
              </h2>
              
              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="chevron-right"
                onClick={() => this.changeMonth(1)}
              ></ui-button-enhanced>
            </div>

            <div class="calendar__view-controls">
              <ui-button-enhanced
                variant={this.viewType === "month" ? "primary" : "secondary"}
                size="small"
                onClick={() => this.viewType = "month"}
              >
                Month
              </ui-button-enhanced>
              <ui-button-enhanced
                variant={this.viewType === "week" ? "primary" : "secondary"}
                size="small"
                onClick={() => this.viewType = "week"}
              >
                Week
              </ui-button-enhanced>
              <ui-button-enhanced
                variant={this.viewType === "day" ? "primary" : "secondary"}
                size="small"
                onClick={() => this.viewType = "day"}
              >
                Day
              </ui-button-enhanced>
            </div>
          </div>

          <div class="calendar__grid">
            {/* Day headers */}
            <div class="calendar__day-headers">
              {this.dayNames.map(day => (
                <div class="calendar__day-header">{day}</div>
              ))}
            </div>

            {/* Calendar days */}
            <div class="calendar__days">
              {monthDays.map(date => {
                const isCurrentMonth = date.getMonth() === this.currentMonth.getMonth();
                const isSelected = this.isSameDay(date, this.selectedDate);
                const isToday = this.isToday(date);
                const isDisabled = this.isDisabled(date);
                const dayEvents = this.getEventsForDate(date);

                return (
                  <div
                    class={`calendar__day 
                      ${!isCurrentMonth ? "calendar__day--other-month" : ""}
                      ${isSelected ? "calendar__day--selected" : ""}
                      ${isToday ? "calendar__day--today" : ""}
                      ${isDisabled ? "calendar__day--disabled" : ""}
                      ${dayEvents.length > 0 ? "calendar__day--has-events" : ""}
                    `}
                    onClick={() => !isDisabled && this.selectDate(date)}
                  >
                    <span class="calendar__day-number">{date.getDate()}</span>
                    
                    {dayEvents.length > 0 && (
                      <div class="calendar__day-events">
                        {dayEvents.slice(0, 3).map(event => (
                          <div 
                            class={`calendar__event calendar__event--${event.type || "default"}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              this.eventClick.emit(event);
                            }}
                          >
                            <ui-icon name="circle" size="small"></ui-icon>
                            <span class="calendar__event-title">{event.title}</span>
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <div class="calendar__more-events">
                            +{dayEvents.length - 3} more
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today button */}
          <div class="calendar__footer">
            <ui-button-enhanced
              variant="secondary"
              icon="calendar"
              onClick={() => {
                const today = new Date();
                this.currentMonth = today;
                this.selectDate(today);
              }}
            >
              Today
            </ui-button-enhanced>
          </div>
        </div>
      </Host>
    );
  }
}
