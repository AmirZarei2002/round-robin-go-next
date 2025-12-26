package scheduler

import "round-robin-os/models"

func RoundRobin(processes []models.Process, quantum int) models.Result {
    time := 0
    completed := 0
    n := len(processes)

    gantt := []string{}
    finishTimes := map[string]int{}
    waitingTimes := map[string]int{}
    tatTimes := map[string]int{}

    for i := range processes {
        processes[i].Remaining = processes[i].Burst
    }

    queue := []int{}
    inQueue := make(map[int]bool)

    for completed < n {
        for i := range processes {
            if processes[i].Arrival <= time && processes[i].Remaining > 0 && !inQueue[i] {
                queue = append(queue, i)
                inQueue[i] = true
            }
        }

        if len(queue) == 0 {
            gantt = append(gantt, "idle")
            time++
            continue
        }

        idx := queue[0]
        queue = queue[1:]
        delete(inQueue, idx)

        p := &processes[idx]
        exec := quantum
        if p.Remaining < quantum {
            exec = p.Remaining
        }

        for i := 0; i < exec; i++ {
            gantt = append(gantt, p.Name)
            time++
            
            for j := range processes {
                if processes[j].Arrival == time && processes[j].Remaining > 0 && !inQueue[j] {
                    queue = append(queue, j)
                    inQueue[j] = true
                }
            }
        }

        p.Remaining -= exec

        if p.Remaining == 0 {
            p.Finish = time
            finishTimes[p.Name] = p.Finish
            completed++
        } else {
            queue = append(queue, idx)
            inQueue[idx] = true
        }
    }

    totalWT := 0
    totalTAT := 0
    for _, p := range processes {
        tat := p.Finish - p.Arrival
        wt := tat - p.Burst

        tatTimes[p.Name] = tat
        waitingTimes[p.Name] = wt

        totalWT += wt
        totalTAT += tat
    }

    return models.Result{
        Gantt:           gantt,
        FinishTimes:     finishTimes,
        WaitingTimes:    waitingTimes,
        TurnaroundTimes: tatTimes,
        AvgWaitingTime:  float64(totalWT) / float64(n),
        AvgTurnaround:   float64(totalTAT) / float64(n),
    }
}
