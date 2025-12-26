package models

type Process struct {
    Name      string `json:"name"`
    Arrival   int    `json:"arrival"`
    Burst     int    `json:"burst"`
    Remaining int    `json:"remaining"`
    Finish    int    `json:"finish"`
}

type Result struct {
    Gantt           []string         `json:"gantt"`
    FinishTimes     map[string]int   `json:"finishTimes"`
    WaitingTimes    map[string]int   `json:"waitingTimes"`
    TurnaroundTimes map[string]int   `json:"turnaroundTimes"`
    AvgWaitingTime  float64          `json:"avgWaitingTime"`
    AvgTurnaround   float64          `json:"avgTurnaround"`
}
