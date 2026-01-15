from flask import Flask, jsonify, request
import requests
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow calls from your Node/Next.js app

LEETCODE_URL = "https://leetcode.com/graphql"

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "Python Service Running"})

# --- 1. NEW ROUTE: Get All Problems (for Topics List) ---
@app.route('/problems', methods=['GET'])
def get_all_problems():
    # Get limit from query param (default to 50)
    limit = request.args.get('limit', default=50, type=int)
    
    query = """
    query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
      problemsetQuestionList: questionList(
        categorySlug: $categorySlug
        limit: $limit
        skip: $skip
        filters: $filters
      ) {
        questions: data {
          title
          titleSlug
          difficulty
          acRate
          topicTags {
            name
            slug
          }
        }
      }
    }
    """
    
    variables = {
        "categorySlug": "",
        "skip": 0,
        "limit": limit,
        "filters": {}
    }

    try:
        response = requests.post(
            LEETCODE_URL, 
            json={'query': query, 'variables': variables}, 
            headers={
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            },
            timeout=10
        )
        
        if response.status_code == 200:
            data = response.json()
            # Extract just the list of questions
            questions = data.get('data', {}).get('problemsetQuestionList', {}).get('questions', [])
            return jsonify(questions)
        else:
            print(f"LeetCode Error: {response.status_code} - {response.text}")
            return jsonify({"error": "Failed to fetch from LeetCode"}), 500

    except Exception as e:
        print(f"Exception: {str(e)}")
        return jsonify({"error": str(e)}), 500


# --- 2. EXISTING ROUTE: Get Single Problem Details ---
@app.route('/get-problem/<title_slug>', methods=['GET'])
def get_problem(title_slug):
    # GraphQL Query to fetch Problem Details
    query = """
    query getQuestionDetail($titleSlug: String!) {
      question(titleSlug: $titleSlug) {
        questionId
        title
        difficulty
        content
        codeSnippets {
          lang
          langSlug
          code
        }
        topicTags {
          name
          slug
        }
      }
    }
    """
    
    variables = {"titleSlug": title_slug}
    
    try:
        response = requests.post(LEETCODE_URL, json={'query': query, 'variables': variables}, headers={
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        
        data = response.json()
        
        if 'data' in data and data['data']['question']:
            return jsonify(data['data']['question'])
        else:
            return jsonify({"error": "Problem not found"}), 404
            
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Run on Port 8000
    print("🚀 LeetCode Python Service running on port 8000")
    app.run(port=8000, debug=True)