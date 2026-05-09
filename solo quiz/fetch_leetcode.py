import requests
import json
import random

url = 'https://leetcode.com/graphql'
query = '''
query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
  problemsetQuestionList: questionList(
    categorySlug: $categorySlug
    limit: $limit
    skip: $skip
    filters: $filters
  ) {
    total: totalNum
    questions: data {
      title
      difficulty
    }
  }
}
'''

# Mapping our system topics to LeetCode tags
TOPIC_MAP = {
    'arrays': 'array',
    'stacks': 'stack',
    'queues': 'queue',
    'sorting': 'sorting',
    'searching': 'binary-search',
    'trees': 'tree',
    'graphs': 'graph',
    'dp': 'dynamic-programming',
    'hashing': 'hash-table',
    'linked_lists': 'linked-list',
    'recursion': 'recursion',
    'strings': 'string'
}

# The topics that we don't fetch from LeetCode (because they aren't standard 
# algorithm tags with a ton of questions on LC, e.g. loops, numpy, pandas)
# are ignored or filled with dummy data if needed. 

def get_questions_for_tag(tag, limit=500):
    print(f"Fetching {limit} questions for tag: {tag}...")
    variables = {
        'categorySlug': '',
        'skip': 0,
        'limit': limit,
        'filters': {'tags': [tag]}
    }
    try:
        res = requests.post(url, json={'query': query, 'variables': variables})
        data = res.json()
        qs = data['data']['problemsetQuestionList']['questions']
        return qs
    except Exception as e:
        print(f"Error fetching {tag}: {e}")
        return []

def build_js_bank():
    output_js = "/* LEETCODE EXTENDED QUESTION BANK */\n\n"
    output_js += "const LC_BANK = {\n"
    
    for sys_topic, lc_tag in TOPIC_MAP.items():
        lc_qs = get_questions_for_tag(lc_tag, limit=500)
        
        generated_mcqs = []
        for q in lc_qs:
            title = q['title']
            diff = q['difficulty']
            
            # We'll generate random MCQs based on the real LeetCode Problem Name
            # Pattern 1: Difficulty
            # Pattern 2: Optimal Data Structure
            
            p_type = random.choice([1, 2, 3])
            
            if p_type == 1:
                question = f"What is the official LeetCode difficulty of '{title}'?"
                opts = ["Easy", "Medium", "Hard", "Very Hard"]
                ans = ["Easy", "Medium", "Hard"].index(diff)
                exp = f"'{title}' is classified as a {diff} problem on LeetCode."
            elif p_type == 2:
                # Ask about topic
                question = f"The optimal solution for the LeetCode problem '{title}' generally utilizes which fundamental data structure?"
                all_topics = ["Array", "Stack", "Queue", "Heap", "Hash Table", "Tree", "Graph", "Linked List"]
                
                # The correct answer is roughly the base tag
                correct_topic = lc_tag.replace('-', ' ').title()
                opts = random.sample([t for t in all_topics if t.lower() != correct_topic.lower()], 3)
                ans = random.randint(0, 3)
                opts.insert(ans, correct_topic)
                
                exp = f"'{title}' is a classic {correct_topic} problem on LeetCode."
            else:
                question = f"In the LeetCode problem '{title}', what is typically the primary focus?"
                opts = ["Algorithm Optimization", "Database Querying", "UI Rendering", "Network Protocol"]
                ans = 0
                exp = f"Like most problems tagged with {lc_tag}, '{title}' focuses on algorithmic problem solving."
                
            generated_mcqs.append({
                "q": question,
                "opts": opts,
                "ans": ans,
                "exp": exp
            })
            
        output_js += f"  {sys_topic}: {json.dumps(generated_mcqs, indent=2)},\n"
        print(f"Added {len(generated_mcqs)} questions for {sys_topic}")
        
    output_js += "};\n\n"
    
    # Merge script to combine with BuiltIn
    output_js += """
for (let topic in LC_BANK) {
  if (LC_BANK.hasOwnProperty(topic)) {
    if (!BUILT_IN_QUESTIONS[topic]) {
      BUILT_IN_QUESTIONS[topic] = [];
    }
    BUILT_IN_QUESTIONS[topic] = BUILT_IN_QUESTIONS[topic].concat(LC_BANK[topic]);
  }
}
"""
    
    with open('js/leetcode_bank.js', 'w', encoding='utf-8') as f:
        f.write(output_js)
    
    print("Done! Generated leetcode_bank.js")

if __name__ == '__main__':
    build_js_bank()
