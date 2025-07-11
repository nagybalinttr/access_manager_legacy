#!/bin/bash

# Test script for Password Management API
# Make sure the server is running on port 3001

BASE_URL="http://localhost:3001/api/v1"
CONTENT_TYPE="Content-Type: application/json"

echo "🔐 Testing Password Manager API"
echo "=================================="

# Step 1: Register a test user
echo ""
echo "1. 👤 Registering test user..."
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/register" \
  -H "$CONTENT_TYPE" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123!",
    "firstName": "Test",
    "lastName": "User"
  }')

echo "Register Response: $REGISTER_RESPONSE"

# Extract access token
ACCESS_TOKEN=$(echo $REGISTER_RESPONSE | grep -o '"accessToken":"[^"]*"' | cut -d'"' -f4)

if [ -z "$ACCESS_TOKEN" ]; then
    echo "❌ Failed to get access token. Trying to login..."
    
    # Try to login if registration failed (user might already exist)
    LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
      -H "$CONTENT_TYPE" \
      -d '{
        "email": "testuser@example.com",
        "password": "TestPassword123!"
      }')
    
    echo "Login Response: $LOGIN_RESPONSE"
    ACCESS_TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"accessToken":"[^"]*"' | cut -d'"' -f4)
fi

if [ -z "$ACCESS_TOKEN" ]; then
    echo "❌ Failed to authenticate. Exiting..."
    exit 1
fi

echo "✅ Authentication successful!"
echo "Access Token: ${ACCESS_TOKEN:0:20}..."

# Step 2: Create a password entry
echo ""
echo "2. 📝 Creating password entry..."
CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/passwords" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "title": "My Gmail Account",
    "fields": [
      {
        "name": "Email",
        "value": "user@gmail.com",
        "type": "email"
      },
      {
        "name": "Password",
        "value": "MySecretPassword123!",
        "type": "password",
        "isPassword": true
      },
      {
        "name": "Recovery Email",
        "value": "backup@example.com",
        "type": "email"
      }
    ],
    "notes": "Main email account for work and personal use"
  }')

echo "Create Response: $CREATE_RESPONSE"

# Extract password entry ID
PASSWORD_ID=$(echo $CREATE_RESPONSE | grep -o '"id":"[^"]*"' | cut -d'"' -f4)

if [ -z "$PASSWORD_ID" ]; then
    echo "❌ Failed to create password entry. Exiting..."
    exit 1
fi

echo "✅ Password entry created with ID: $PASSWORD_ID"

# Step 3: Get all password entries
echo ""
echo "3. 📋 Getting all password entries..."
GET_ALL_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Get All Response: $GET_ALL_RESPONSE"

# Step 4: Get specific password entry (encrypted)
echo ""
echo "4. 🔒 Getting password entry (encrypted)..."
GET_ENCRYPTED_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords/$PASSWORD_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Get Encrypted Response: $GET_ENCRYPTED_RESPONSE"

# Step 5: Get specific password entry (decrypted)
echo ""
echo "5. 🔓 Getting password entry (decrypted)..."
GET_DECRYPTED_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords/$PASSWORD_ID?decrypt=true" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Get Decrypted Response: $GET_DECRYPTED_RESPONSE"

# Step 6: Update password entry
echo ""
echo "6. ✏️  Updating password entry..."
UPDATE_RESPONSE=$(curl -s -X PUT "$BASE_URL/passwords/$PASSWORD_ID" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "title": "My Gmail Account (Updated)",
    "fields": [
      {
        "name": "Email",
        "value": "user@gmail.com",
        "type": "email"
      },
      {
        "name": "Password",
        "value": "MyNewSecretPassword456!",
        "type": "password",
        "isPassword": true
      },
      {
        "name": "Recovery Email",
        "value": "backup@example.com",
        "type": "email"
      },
      {
        "name": "2FA Secret",
        "value": "ABCD1234EFGH5678",
        "type": "text"
      }
    ],
    "notes": "Main email account - password updated and 2FA added"
  }')

echo "Update Response: $UPDATE_RESPONSE"

# Step 7: Search password entries
echo ""
echo "7. 🔍 Searching password entries..."
SEARCH_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords/search?q=gmail" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Search Response: $SEARCH_RESPONSE"

# Step 8: Delete password entry
echo ""
echo "8. 🗑️  Deleting password entry..."
DELETE_RESPONSE=$(curl -s -X DELETE "$BASE_URL/passwords/$PASSWORD_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Delete Response: $DELETE_RESPONSE"

# Step 9: Verify deletion
echo ""
echo "9. ✅ Verifying deletion..."
VERIFY_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords/$PASSWORD_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Verify Response: $VERIFY_RESPONSE"

echo ""
echo "🎉 Password Management API Testing Complete!"
echo "==============================================" 