package server

import (
    "net/http"
    "round-robin-os/models"
    "round-robin-os/scheduler"
    "round-robin-os/services"

    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"
)

type RequestBody struct {
    Quantum   int               `json:"quantum"`
    Processes []models.Process  `json:"processes"`
}

type ValidateRequestBody struct {
    Quantum   int               `json:"quantum"`
    Processes []models.Process  `json:"processes"`
    Result    models.Result     `json:"result"`
}

func SetupServer() *gin.Engine {
    r := gin.Default()

    r.Use(cors.New(cors.Config{
        AllowOrigins:     []string{"http://localhost:3000"},
        AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
        AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
        AllowCredentials: true,
    }))

    r.POST("/round-robin", func(c *gin.Context) {
        var body RequestBody

        if err := c.BindJSON(&body); err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "Bad input"})
            return
        }

        result := scheduler.RoundRobin(body.Processes, body.Quantum)

        c.JSON(http.StatusOK, result)
    })

	n8nService := services.NewN8NService()

	r.POST("/round-robin/validate", func(c *gin.Context) {
		var body ValidateRequestBody

		if err := c.BindJSON(&body); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
			return
		}

		validationResult, err := n8nService.ValidateSchedulingResult(body.Quantum, body.Processes, body.Result)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, validationResult)
	})

    return r
}
