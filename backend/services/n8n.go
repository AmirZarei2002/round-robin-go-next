package services

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

type ValidationRequest struct {
	Quantum   int         `json:"quantum"`
	Processes interface{} `json:"processes"`
	Result    interface{} `json:"result"`
}

type ValidationResponse struct {
	Status      string   `json:"status"`
	Explanation string   `json:"explanation"`
	Suggestions []string `json:"suggestions,omitempty"`
}

type N8NService struct {
	webhookURL string
	httpClient *http.Client
}

func NewN8NService() *N8NService {
	webhookURL := os.Getenv("N8N_WEBHOOK_URL")
	if webhookURL == "" {
		webhookURL = "http://localhost:5678/webhook-test/round-robin-validate"
	}

	return &N8NService{
		webhookURL: webhookURL,
		httpClient: &http.Client{
			Timeout: 30 * time.Second,
		},
	}
}

func (s *N8NService) ValidateSchedulingResult(quantum int, processes interface{}, result interface{}) (*ValidationResponse, error) {
	payload := ValidationRequest{
		Quantum:   quantum,
		Processes: processes,
		Result:    result,
	}

	jsonData, err := json.Marshal(payload)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal request: %w", err)
	}

	req, err := http.NewRequest("POST", s.webhookURL, bytes.NewBuffer(jsonData))
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}

	req.Header.Set("Content-Type", "application/json")

	resp, err := s.httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to call n8n webhook: %w", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read response body: %w", err)
	}

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("n8n webhook returned status %d: %s", resp.StatusCode, string(body))
	}

	fmt.Printf("N8N Response Body: %s\n", string(body))
	fmt.Printf("Response Body Length: %d\n", len(body))

	if len(body) == 0 {
		return nil, fmt.Errorf("n8n webhook returned empty response body")
	}

	var validationResp ValidationResponse
	if err := json.Unmarshal(body, &validationResp); err != nil {
		return nil, fmt.Errorf("failed to unmarshal response (body: %s): %w", string(body), err)
	}

	return &validationResp, nil
}
