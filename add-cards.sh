#!/bin/bash

# Add Decision-Making Vocabulary cards to Anki via AnkiConnect

ANKI_URL="http://localhost:8765"
DECK_NAME="English Preply"

# Function to add a card
add_card() {
  local front=$1
  local polish=$2
  local example=$3
  local grammar=$4

  local back="<b>Polish:</b> $polish<br><b>Example:</b> $example<br><b>Grammar:</b> $grammar"

  local payload=$(cat <<EOF
{
  "action": "addNote",
  "version": 6,
  "params": {
    "note": {
      "deckName": "$DECK_NAME",
      "modelName": "Basic",
      "fields": {
        "Front": "$front",
        "Back": "$back"
      },
      "tags": ["decision-making", "vocab"]
    }
  }
}
EOF
)

  echo "Adding: $front..."
  curl -s -X POST "$ANKI_URL" \
    -H "Content-Type: application/json" \
    -d "$payload"

  echo ""
}

# Add all cards
add_card "trade-off" "wymiana/wybór kosztem (czegoś)" "There's a trade-off between performance and code readability." "noun | /ˈtreɪd ɒf/"

add_card "constraint" "ograniczenie" "We had budget constraints, so we couldn't hire more developers." "noun | /kənˈstreɪnt/"

add_card "compromise" "kompromis" "We reached a compromise: use caching to improve performance without major refactoring." "noun/verb | /ˈkɒmprəmaɪz/"

add_card "bottleneck" "wąskie gardło" "The database queries became a bottleneck in our application." "noun | /ˈbɒtl.nek/"

add_card "scalability" "skalowalność" "Microservices improve application scalability." "noun | /ˌskeɪ.ləˈbɪl.ɪ.ti/"

add_card "maintainability" "łatność utrzymania/konserwacji" "Writing clean code improves long-term maintainability." "noun | /ˌmeɪn.tən.əˈbɪl.ɪ.ti/"

add_card "performance overhead" "narzut wydajności" "Adding logging has minimal performance overhead." "noun phrase | /pəˈfɔːrməns ˈoʊvɚ.hed/"

add_card "opportunity cost" "koszt alternatywny" "The opportunity cost of this project is not developing new features." "noun phrase | /ˌɑp.ərˈtunə.ti kɔːst/"

add_card "short-term vs long-term impact" "wpływ krótkoterminowy vs długoterminowy" "We must consider both short-term and long-term impact of this architecture decision." "noun phrase"

echo "✓ All cards added!"
