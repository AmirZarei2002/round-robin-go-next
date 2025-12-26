package main

import (
    "round-robin-os/server"
)

func main() {
    r := server.SetupServer()
    r.Run(":8000") 
}
