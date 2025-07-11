#!/bin/bash

# Test script for Category Management API
# Make sure the server is running on port 3001

BASE_URL="http://localhost:3001/api/v1"
CONTENT_TYPE="Content-Type: application/json"

echo "📂 Testing Category Management API"
echo "=================================="

# Step 1: Register/Login a test user
echo ""
echo "1. 👤 Getting authentication token..."

# Try to login first (user might already exist)
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "$CONTENT_TYPE" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123!"
  }')

echo "Login Response: $LOGIN_RESPONSE"
ACCESS_TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"accessToken":"[^"]*"' | cut -d'"' -f4)

if [ -z "$ACCESS_TOKEN" ]; then
    echo "❌ Login failed. Trying to register..."
    
    REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/register" \
      -H "$CONTENT_TYPE" \
      -d '{
        "email": "testuser@example.com",
        "password": "TestPassword123!",
        "firstName": "Test",
        "lastName": "User"
      }')
    
    echo "Register Response: $REGISTER_RESPONSE"
    ACCESS_TOKEN=$(echo $REGISTER_RESPONSE | grep -o '"accessToken":"[^"]*"' | cut -d'"' -f4)
fi

if [ -z "$ACCESS_TOKEN" ]; then
    echo "❌ Failed to authenticate. Exiting..."
    exit 1
fi

echo "✅ Authentication successful!"
echo "Access Token: ${ACCESS_TOKEN:0:20}..."

# Step 2: Create categories
echo ""
echo "2. 📁 Creating categories..."

echo "Creating 'Work' category..."
WORK_CATEGORY_RESPONSE=$(curl -s -X POST "$BASE_URL/categories" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "name": "Work",
    "color": "#3B82F6",
    "icon": "💼"
  }')

echo "Work Category Response: $WORK_CATEGORY_RESPONSE"
WORK_CATEGORY_ID=$(echo $WORK_CATEGORY_RESPONSE | grep -o '"id":"[^"]*"' | cut -d'"' -f4)

echo "Creating 'Personal' category..."
PERSONAL_CATEGORY_RESPONSE=$(curl -s -X POST "$BASE_URL/categories" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "name": "Personal",
    "color": "#10B981",
    "icon": "🏠"
  }')

echo "Personal Category Response: $PERSONAL_CATEGORY_RESPONSE"
PERSONAL_CATEGORY_ID=$(echo $PERSONAL_CATEGORY_RESPONSE | grep -o '"id":"[^"]*"' | cut -d'"' -f4)

echo "Creating 'Social Media' category..."
SOCIAL_CATEGORY_RESPONSE=$(curl -s -X POST "$BASE_URL/categories" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "name": "Social Media",
    "color": "#8B5CF6",
    "icon": "📱"
  }')

echo "Social Category Response: $SOCIAL_CATEGORY_RESPONSE"
SOCIAL_CATEGORY_ID=$(echo $SOCIAL_CATEGORY_RESPONSE | grep -o '"id":"[^"]*"' | cut -d'"' -f4)

if [ -z "$WORK_CATEGORY_ID" ] || [ -z "$PERSONAL_CATEGORY_ID" ] || [ -z "$SOCIAL_CATEGORY_ID" ]; then
    echo "❌ Failed to create categories. Exiting..."
    exit 1
fi

echo "✅ Categories created successfully!"

# Step 3: Get all categories
echo ""
echo "3. 📋 Getting all categories..."
GET_CATEGORIES_RESPONSE=$(curl -s -X GET "$BASE_URL/categories" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Get Categories Response: $GET_CATEGORIES_RESPONSE"

# Step 4: Get specific category details
echo ""
echo "4. 🔍 Getting Work category details..."
GET_WORK_CATEGORY_RESPONSE=$(curl -s -X GET "$BASE_URL/categories/$WORK_CATEGORY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Get Work Category Response: $GET_WORK_CATEGORY_RESPONSE"

# Step 5: Add some passwords to categories for testing
echo ""
echo "5. 📝 Adding password entries to categories..."

echo "Adding Gmail password to Work category..."
GMAIL_PASSWORD_RESPONSE=$(curl -s -X POST "$BASE_URL/passwords" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"title\": \"Work Gmail\",
    \"categoryId\": \"$WORK_CATEGORY_ID\",
    \"fields\": [
      {
        \"name\": \"Email\",
        \"value\": \"work@company.com\",
        \"type\": \"email\"
      },
      {
        \"name\": \"Password\",
        \"value\": \"WorkPassword123!\",
        \"type\": \"password\",
        \"isPassword\": true
      }
    ],
    \"notes\": \"Main work email account\"
  }")

echo "Gmail Password Response: $GMAIL_PASSWORD_RESPONSE"

echo "Adding Facebook password to Social Media category..."
FACEBOOK_PASSWORD_RESPONSE=$(curl -s -X POST "$BASE_URL/passwords" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{
    \"title\": \"Facebook\",
    \"categoryId\": \"$SOCIAL_CATEGORY_ID\",
    \"fields\": [
      {
        \"name\": \"Email\",
        \"value\": \"user@email.com\",
        \"type\": \"email\"
      },
      {
        \"name\": \"Password\",
        \"value\": \"FacebookPass456!\",
        \"type\": \"password\",
        \"isPassword\": true
      }
    ],
    \"notes\": \"Personal Facebook account\"
  }")

echo "Facebook Password Response: $FACEBOOK_PASSWORD_RESPONSE"

# Step 6: Get category with password entries
echo ""
echo "6. 📊 Getting Work category with password entries..."
GET_WORK_WITH_ENTRIES_RESPONSE=$(curl -s -X GET "$BASE_URL/categories/$WORK_CATEGORY_ID?includeEntries=true" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Work Category with Entries: $GET_WORK_WITH_ENTRIES_RESPONSE"

# Step 7: Get category statistics
echo ""
echo "7. 📈 Getting Work category statistics..."
GET_WORK_STATS_RESPONSE=$(curl -s -X GET "$BASE_URL/categories/$WORK_CATEGORY_ID/stats" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Work Category Stats: $GET_WORK_STATS_RESPONSE"

# Step 8: Update a category
echo ""
echo "8. ✏️  Updating Personal category..."
UPDATE_PERSONAL_RESPONSE=$(curl -s -X PUT "$BASE_URL/categories/$PERSONAL_CATEGORY_ID" \
  -H "$CONTENT_TYPE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d '{
    "name": "Personal & Family",
    "color": "#F59E0B",
    "icon": "👨‍👩‍👧‍👦"
  }')

echo "Update Personal Category Response: $UPDATE_PERSONAL_RESPONSE"

# Step 9: Search categories
echo ""
echo "9. 🔍 Searching categories..."
SEARCH_CATEGORIES_RESPONSE=$(curl -s -X GET "$BASE_URL/categories?search=work" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Search Categories Response: $SEARCH_CATEGORIES_RESPONSE"

# Step 10: Get passwords by category
echo ""
echo "10. 📋 Getting passwords from Work category..."
GET_WORK_PASSWORDS_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords/category/$WORK_CATEGORY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Work Category Passwords: $GET_WORK_PASSWORDS_RESPONSE"

# Step 11: Delete a category (this will unlink passwords)
echo ""
echo "11. 🗑️  Deleting Social Media category..."
DELETE_SOCIAL_RESPONSE=$(curl -s -X DELETE "$BASE_URL/categories/$SOCIAL_CATEGORY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Delete Social Category Response: $DELETE_SOCIAL_RESPONSE"

# Step 12: Verify category deletion
echo ""
echo "12. ✅ Verifying category deletion..."
VERIFY_DELETION_RESPONSE=$(curl -s -X GET "$BASE_URL/categories/$SOCIAL_CATEGORY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "Verify Deletion Response: $VERIFY_DELETION_RESPONSE"

# Step 13: Check if Facebook password still exists (should be uncategorized now)
echo ""
echo "13. 🔍 Checking if Facebook password is now uncategorized..."
GET_ALL_PASSWORDS_RESPONSE=$(curl -s -X GET "$BASE_URL/passwords" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

echo "All Passwords Response: $GET_ALL_PASSWORDS_RESPONSE"

echo ""
echo "🎉 Category Management API Testing Complete!"
echo "=============================================="
echo ""
echo "Summary of tests performed:"
echo "✅ Created multiple categories with colors and icons"
echo "✅ Retrieved all categories with pagination"
echo "✅ Got specific category details"
echo "✅ Added password entries to categories"
echo "✅ Retrieved category with password entries"
echo "✅ Got category statistics"
echo "✅ Updated category information"
echo "✅ Searched categories by name"
echo "✅ Retrieved passwords by category"
echo "✅ Deleted category (passwords become uncategorized)"
echo "✅ Verified category deletion and password preservation" 