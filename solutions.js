const SOL={
'maximum-subarray':`int maxSubArray(vector<int>& a){
  int sum=0,best=INT_MIN;
  for(int x:a){ sum+=x; best=max(best,sum); if(sum<0) sum=0; }
  return best;
} // O(n) time, O(1) space`,
'majority-element':`int majorityElement(vector<int>& a){
  int c=0,ans=0;
  for(int x:a){ if(c==0) ans=x; c+= x==ans?1:-1; }
  return ans;
} // O(n), O(1)`,
'best-time-to-buy-and-sell-stock':`int maxProfit(vector<int>& p){
  int low=p[0],best=0;
  for(int x:p){ low=min(low,x); best=max(best,x-low); }
  return best;
} // O(n), O(1)`,
'container-with-most-water':`int maxArea(vector<int>& h){
  int i=0,j=h.size()-1,best=0;
  while(i<j){ best=max(best,(j-i)*min(h[i],h[j])); h[i]<h[j]?i++:j--; }
  return best;
} // O(n), O(1)`,
'product-of-array-except-self':`vector<int> productExceptSelf(vector<int>& a){
  int n=a.size(); vector<int> r(n,1);
  for(int i=1;i<n;i++) r[i]=r[i-1]*a[i-1];
  for(int i=n-1,s=1;i>=0;i--){ r[i]*=s; s*=a[i]; }
  return r;
} // O(n), O(1) extra`,
'binary-search':`int search(vector<int>& a,int t){
  int l=0,h=a.size()-1;
  while(l<=h){ int m=l+(h-l)/2;
    if(a[m]==t) return m;
    a[m]<t? l=m+1 : h=m-1; }
  return -1;
} // O(log n), O(1)`,
'two-sum':`vector<int> twoSum(vector<int>& a,int t){
  unordered_map<int,int> m;
  for(int i=0;i<a.size();i++){
    if(m.count(t-a[i])) return {m[t-a[i]],i};
    m[a[i]]=i; }
  return {};
} // O(n), O(n)`,
'reverse-linked-list':`ListNode* reverseList(ListNode* head){
  ListNode* prev=nullptr;
  while(head){ ListNode* next=head->next; head->next=prev; prev=head; head=next; }
  return prev;
} // O(n), O(1)`,
'middle-of-the-linked-list':`ListNode* middleNode(ListNode* head){
  ListNode *s=head,*f=head;
  while(f && f->next){ s=s->next; f=f->next->next; }
  return s;
} // O(n), O(1)`,
'valid-parentheses':`bool isValid(string s){
  stack<char> st;
  for(char c:s){
    if(c=='(') st.push(')');
    else if(c=='[') st.push(']');
    else if(c=='{') st.push('}');
    else { if(st.empty()||st.top()!=c) return false; st.pop(); } }
  return st.empty();
} // O(n), O(n)`};

Object.assign(SOL,{
'powx-n':`double myPow(double x,int n){ long long e=n; if(e<0){x=1/x;e=-e;}
 double r=1; while(e){ if(e&1) r*=x; x*=x; e>>=1; } return r; }`,
'search-in-rotated-sorted-array':`int search(vector<int>& a,int t){ int l=0,h=a.size()-1;
 while(l<=h){ int m=(l+h)/2; if(a[m]==t) return m;
  if(a[l]<=a[m]){ if(a[l]<=t&&t<a[m]) h=m-1; else l=m+1; }
  else { if(a[m]<t&&t<=a[h]) l=m+1; else h=m-1; } }
 return -1; }`,
'peak-index-in-a-mountain-array':`int peakIndexInMountainArray(vector<int>& a){ int l=0,h=a.size()-1;
 while(l<h){ int m=(l+h)/2; a[m]<a[m+1]? l=m+1 : h=m; } return l; }`,
'single-element-in-a-sorted-array':`int singleNonDuplicate(vector<int>& a){ int l=0,h=a.size()-1;
 while(l<h){ int m=(l+h)/2; if(m%2) m--; a[m]==a[m+1]? l=m+2 : h=m; } return a[l]; }`,
'sort-colors':`void sortColors(vector<int>& a){ int l=0,m=0,h=a.size()-1;
 while(m<=h){ if(a[m]==0) swap(a[l++],a[m++]); else if(a[m]==1) m++; else swap(a[m],a[h--]); } }`,
'merge-sorted-array':`void merge(vector<int>& a,int m,vector<int>& b,int n){ int i=m-1,j=n-1,k=m+n-1;
 while(j>=0) a[k--]= (i>=0&&a[i]>b[j])? a[i--] : b[j--]; }`,
'next-permutation':`void nextPermutation(vector<int>& a){ int n=a.size(),i=n-2;
 while(i>=0&&a[i]>=a[i+1]) i--;
 if(i>=0){ int j=n-1; while(a[j]<=a[i]) j--; swap(a[i],a[j]); }
 reverse(a.begin()+i+1,a.end()); }`,
'valid-palindrome':`bool isPalindrome(string s){ int i=0,j=s.size()-1;
 while(i<j){ if(!isalnum(s[i])) i++; else if(!isalnum(s[j])) j--;
  else if(tolower(s[i++])!=tolower(s[j--])) return false; } return true; }`,
'remove-all-occurrences-of-a-substring':`string removeOccurrences(string s,string p){
 while(s.find(p)!=string::npos) s.erase(s.find(p),p.size()); return s; }`,
'permutation-in-string':`bool checkInclusion(string p,string s){ if(p.size()>s.size()) return false;
 vector<int> a(26),b(26); for(char c:p) a[c-'a']++;
 for(int i=0;i<s.size();i++){ b[s[i]-'a']++; if(i>=p.size()) b[s[i-p.size()]-'a']--; if(a==b) return true; }
 return false; }`,
'reverse-words-in-a-string':`string reverseWords(string s){ stringstream in(s); string w,r;
 while(in>>w) r= r.empty()? w : w+" "+r; return r; }`,
'string-compression':`int compress(vector<char>& c){ int k=0;
 for(int i=0,j;i<c.size();i=j){ for(j=i;j<c.size()&&c[j]==c[i];j++);
  c[k++]=c[i]; if(j-i>1) for(char d:to_string(j-i)) c[k++]=d; } return k; }`,
'search-a-2d-matrix':`bool searchMatrix(vector<vector<int>>& a,int t){ int n=a[0].size(),l=0,h=a.size()*n-1;
 while(l<=h){ int m=(l+h)/2,v=a[m/n][m%n]; if(v==t) return true; v<t? l=m+1 : h=m-1; } return false; }`,
'search-a-2d-matrix-ii':`bool searchMatrix(vector<vector<int>>& a,int t){ int r=0,c=a[0].size()-1;
 while(r<a.size()&&c>=0){ if(a[r][c]==t) return true; a[r][c]>t? c-- : r++; } return false; }`,
'spiral-matrix':`vector<int> spiralOrder(vector<vector<int>>& a){ vector<int> r;
 int t=0,b=a.size()-1,L=0,R=a[0].size()-1;
 while(t<=b&&L<=R){ for(int j=L;j<=R;j++) r.push_back(a[t][j]); t++;
  for(int i=t;i<=b;i++) r.push_back(a[i][R]); R--;
  if(t<=b){ for(int j=R;j>=L;j--) r.push_back(a[b][j]); b--; }
  if(L<=R){ for(int i=b;i>=t;i--) r.push_back(a[i][L]); L++; } } return r; }`,
'find-the-duplicate-number':`int findDuplicate(vector<int>& a){ int s=a[0],f=a[0];
 do{ s=a[s]; f=a[a[f]]; }while(s!=f); s=a[0]; while(s!=f){ s=a[s]; f=a[f]; } return s; }`,
'find-missing-and-repeated-values':`vector<int> findMissingAndRepeatedValues(vector<vector<int>>& g){ int n=g.size(),d,m;
 vector<int> c(n*n+1); for(auto& r:g) for(int x:r) c[x]++;
 for(int i=1;i<=n*n;i++){ if(c[i]==2) d=i; if(!c[i]) m=i; } return {d,m}; }`,
'3sum':`vector<vector<int>> threeSum(vector<int>& a){ sort(a.begin(),a.end()); vector<vector<int>> r;
 for(int i=0;i<a.size();i++){ if(i&&a[i]==a[i-1]) continue; int j=i+1,k=a.size()-1;
  while(j<k){ int s=a[i]+a[j]+a[k]; if(s<0) j++; else if(s>0) k--;
   else { r.push_back({a[i],a[j++],a[k--]}); while(j<k&&a[j]==a[j-1]) j++; } } } return r; }`,
'4sum':`vector<vector<int>> fourSum(vector<int>& a,int t){ sort(a.begin(),a.end()); vector<vector<int>> r; int n=a.size();
 for(int i=0;i<n;i++){ if(i&&a[i]==a[i-1]) continue;
  for(int j=i+1;j<n;j++){ if(j>i+1&&a[j]==a[j-1]) continue; int p=j+1,q=n-1;
   while(p<q){ long long s=(long long)a[i]+a[j]+a[p]+a[q]; if(s<t) p++; else if(s>t) q--;
    else { r.push_back({a[i],a[j],a[p++],a[q--]}); while(p<q&&a[p]==a[p-1]) p++; } } } } return r; }`,
'subarray-sum-equals-k':`int subarraySum(vector<int>& a,int k){ unordered_map<int,int> m{{0,1}}; int s=0,c=0;
 for(int x:a){ s+=x; if(m.count(s-k)) c+=m[s-k]; m[s]++; } return c; }`,
'linked-list-cycle-ii':`ListNode* detectCycle(ListNode* h){ ListNode *s=h,*f=h;
 while(f&&f->next){ s=s->next; f=f->next->next;
  if(s==f){ for(s=h;s!=f;s=s->next) f=f->next; return s; } } return nullptr; }`,
'merge-two-sorted-lists':`ListNode* mergeTwoLists(ListNode* a,ListNode* b){ if(!a) return b; if(!b) return a;
 if(a->val>b->val) swap(a,b); a->next=mergeTwoLists(a->next,b); return a; }`,
'copy-list-with-random-pointer':`Node* copyRandomList(Node* h){ unordered_map<Node*,Node*> m;
 for(Node* p=h;p;p=p->next) m[p]=new Node(p->val);
 for(Node* p=h;p;p=p->next){ m[p]->next=m[p->next]; m[p]->random=m[p->random]; } return m[h]; }`,
'swap-nodes-in-pairs':`ListNode* swapPairs(ListNode* h){ if(!h||!h->next) return h;
 ListNode* n=h->next; h->next=swapPairs(n->next); n->next=h; return n; }`,
'reverse-nodes-in-k-group':`ListNode* reverseKGroup(ListNode* h,int k){ ListNode* p=h;
 for(int i=0;i<k;i++){ if(!p) return h; p=p->next; }
 ListNode* prev=reverseKGroup(p,k);
 while(h!=p){ ListNode* n=h->next; h->next=prev; prev=h; h=n; } return prev; }`,
'next-greater-element-i':`vector<int> nextGreaterElement(vector<int>& a,vector<int>& b){ stack<int> s; unordered_map<int,int> m;
 for(int x:b){ while(s.size()&&s.top()<x){ m[s.top()]=x; s.pop(); } s.push(x); }
 for(int& x:a) x= m.count(x)? m[x] : -1; return a; }`,
'trapping-rain-water':`int trap(vector<int>& h){ int l=0,r=h.size()-1,L=0,R=0,w=0;
 while(l<r){ L=max(L,h[l]); R=max(R,h[r]); if(L<R) w+=L-h[l++]; else w+=R-h[r--]; } return w; }`,
'largest-rectangle-in-histogram':`int largestRectangleArea(vector<int>& h){ h.push_back(0); stack<int> s; int best=0;
 for(int i=0;i<h.size();i++){ while(s.size()&&h[s.top()]>=h[i]){ int x=h[s.top()]; s.pop();
   best=max(best,x*(s.empty()? i : i-s.top()-1)); } s.push(i); } return best; }`});

Object.assign(SOL,{
'online-stock-span':`stack<pair<int,int>> s;
int next(int p){ int k=1; while(s.size()&&s.top().first<=p){ k+=s.top().second; s.pop(); } s.push({p,k}); return k; }`,
'L72':`vector<int> prevSmaller(vector<int>& a){ stack<int> s; vector<int> r;
 for(int x:a){ while(s.size()&&s.top()>=x) s.pop(); r.push_back(s.size()?s.top():-1); s.push(x); } return r; }`,
'min-stack':`class MinStack{ stack<pair<int,int>> s; public:
 void push(int v){ s.push({v,s.size()?min(v,s.top().second):v}); }
 void pop(){ s.pop(); } int top(){ return s.top().first; } int getMin(){ return s.top().second; } };`,
'next-greater-element-ii':`vector<int> nextGreaterElements(vector<int>& a){ int n=a.size(); vector<int> r(n,-1); stack<int> s;
 for(int i=0;i<2*n;i++){ while(s.size()&&a[s.top()]<a[i%n]){ r[s.top()]=a[i%n]; s.pop(); } if(i<n) s.push(i); } return r; }`,
'L77':`int celebrity(vector<vector<int>>& m){ int n=m.size(),c=0;
 for(int i=1;i<n;i++) if(m[c][i]) c=i;
 for(int i=0;i<n;i++) if(i!=c&&(m[c][i]||!m[i][c])) return -1; return c; }`,
'design-circular-queue':`class MyCircularQueue{ vector<int> a; int f=0,n=0; public:
 MyCircularQueue(int k):a(k){}
 bool enQueue(int v){ if(isFull()) return false; a[(f+n++)%a.size()]=v; return true; }
 bool deQueue(){ if(!n) return false; f=(f+1)%a.size(); n--; return true; }
 int Front(){ return n?a[f]:-1; } int Rear(){ return n?a[(f+n-1)%a.size()]:-1; }
 bool isEmpty(){ return !n; } bool isFull(){ return n==a.size(); } };`,
'implement-queue-using-stacks':`class MyQueue{ stack<int> in,out; public:
 void push(int x){ in.push(x); }
 int peek(){ if(out.empty()) while(in.size()){ out.push(in.top()); in.pop(); } return out.top(); }
 int pop(){ int x=peek(); out.pop(); return x; } bool empty(){ return in.empty()&&out.empty(); } };`,
'implement-stack-using-queues':`class MyStack{ queue<int> q; public:
 void push(int x){ q.push(x); for(int i=1;i<q.size();i++){ q.push(q.front()); q.pop(); } }
 int pop(){ int x=q.front(); q.pop(); return x; } int top(){ return q.front(); } bool empty(){ return q.empty(); } };`,
'first-unique-character-in-a-string':`int firstUniqChar(string s){ int c[256]={0}; for(char x:s) c[x]++;
 for(int i=0;i<s.size();i++) if(c[s[i]]==1) return i; return -1; }`,
'sliding-window-maximum':`vector<int> maxSlidingWindow(vector<int>& a,int k){ deque<int> d; vector<int> r;
 for(int i=0;i<a.size();i++){ if(d.size()&&d.front()<=i-k) d.pop_front();
  while(d.size()&&a[d.back()]<=a[i]) d.pop_back(); d.push_back(i); if(i>=k-1) r.push_back(a[d.front()]); } return r; }`,
'gas-station':`int canCompleteCircuit(vector<int>& g,vector<int>& c){ int all=0,cur=0,s=0;
 for(int i=0;i<g.size();i++){ int d=g[i]-c[i]; all+=d; cur+=d; if(cur<0){ s=i+1; cur=0; } } return all<0?-1:s; }`,
'lru-cache':`class LRUCache{ int cap; list<pair<int,int>> l; unordered_map<int,list<pair<int,int>>::iterator> m; public:
 LRUCache(int c):cap(c){}
 int get(int k){ if(!m.count(k)) return -1; l.splice(l.begin(),l,m[k]); return m[k]->second; }
 void put(int k,int v){ if(get(k)!=-1){ m[k]->second=v; return; } l.push_front({k,v}); m[k]=l.begin();
  if(l.size()>cap){ m.erase(l.back().first); l.pop_back(); } } };`,
'flatten-a-multilevel-doubly-linked-list':`Node* flatten(Node* h){ for(Node* p=h;p;p=p->next) if(p->child){ Node* c=p->child,*t=c;
  while(t->next) t=t->next; t->next=p->next; if(p->next) p->next->prev=t;
  p->next=c; c->prev=p; p->child=nullptr; } return h; }`,
'fibonacci-number':`int fib(int n){ return n<2?n:fib(n-1)+fib(n-2); }`,
'subsets':`vector<vector<int>> subsets(vector<int>& a){ vector<vector<int>> r{{}};
 for(int x:a){ int n=r.size(); for(int i=0;i<n;i++){ auto v=r[i]; v.push_back(x); r.push_back(v); } } return r; }`,
'subsets-ii':`vector<vector<int>> subsetsWithDup(vector<int>& a){ sort(a.begin(),a.end()); vector<vector<int>> r{{}}; int n=0;
 for(int i=0;i<a.size();i++){ int s=(i&&a[i]==a[i-1])?n:0; n=r.size(); for(int j=s;j<n;j++){ auto v=r[j]; v.push_back(a[i]); r.push_back(v); } } return r; }`,
'permutations':`vector<vector<int>> permute(vector<int>& a){ sort(a.begin(),a.end()); vector<vector<int>> r;
 do r.push_back(a); while(next_permutation(a.begin(),a.end())); return r; } // also practise the swap backtracking`,
'n-queens':`vector<vector<string>> res;
void go(vector<string>& b,int r){ int n=b.size(); if(r==n){ res.push_back(b); return; }
 for(int c=0;c<n;c++){ bool ok=true; for(int i=0;i<r;i++){ int d=r-i;
   if(b[i][c]=='Q'||(c>=d&&b[i][c-d]=='Q')||(c+d<n&&b[i][c+d]=='Q')) ok=false; }
  if(ok){ b[r][c]='Q'; go(b,r+1); b[r][c]='.'; } } }
vector<vector<string>> solveNQueens(int n){ vector<string> b(n,string(n,'.')); go(b,0); return res; }`,
'sudoku-solver':`bool ok(vector<vector<char>>& b,int r,int c,char d){ for(int i=0;i<9;i++)
 if(b[r][i]==d||b[i][c]==d||b[r/3*3+i/3][c/3*3+i%3]==d) return false; return true; }
bool go(vector<vector<char>>& b){ for(int r=0;r<9;r++) for(int c=0;c<9;c++) if(b[r][c]=='.'){
  for(char d='1';d<='9';d++) if(ok(b,r,c,d)){ b[r][c]=d; if(go(b)) return true; b[r][c]='.'; } return false; } return true; }
void solveSudoku(vector<vector<char>>& b){ go(b); }`,
'L48':`void go(vector<vector<int>>& g,int r,int c,string p,vector<string>& res){ int n=g.size();
 if(r<0||c<0||r>=n||c>=n||!g[r][c]) return; if(r==n-1&&c==n-1){ res.push_back(p); return; }
 g[r][c]=0; go(g,r+1,c,p+'D',res); go(g,r,c-1,p+'L',res); go(g,r,c+1,p+'R',res); go(g,r-1,c,p+'U',res); g[r][c]=1; }`,
'combination-sum':`vector<vector<int>> res; vector<int> v;
void go(vector<int>& a,int i,int t){ if(t==0){ res.push_back(v); return; } if(i==a.size()||t<0) return;
 v.push_back(a[i]); go(a,i,t-a[i]); v.pop_back(); go(a,i+1,t); }
vector<vector<int>> combinationSum(vector<int>& a,int t){ go(a,0,t); return res; }`,
'palindrome-partitioning':`vector<vector<string>> res; vector<string> v;
void go(string& s,int i){ if(i==s.size()){ res.push_back(v); return; }
 for(int j=i;j<s.size();j++){ string t=s.substr(i,j-i+1); if(t==string(t.rbegin(),t.rend())){ v.push_back(t); go(s,j+1); v.pop_back(); } } }
vector<vector<string>> partition(string s){ go(s,0); return res; }`,
'sort-an-array':`// Merge sort
void ms(vector<int>& a,int l,int r){ if(l>=r) return; int m=(l+r)/2; ms(a,l,m); ms(a,m+1,r);
 vector<int> t; int i=l,j=m+1; while(i<=m||j<=r) t.push_back(j>r||(i<=m&&a[i]<=a[j])?a[i++]:a[j++]);
 copy(t.begin(),t.end(),a.begin()+l); }
vector<int> sortArray(vector<int>& a){ ms(a,0,a.size()-1); return a; }
// Quick sort
void qs(vector<int>& a,int l,int r){ if(l>=r) return; swap(a[r],a[l+rand()%(r-l+1)]); int p=a[r],lt=l,i=l,gt=r;
 while(i<=gt){ if(a[i]<p) swap(a[lt++],a[i++]); else if(a[i]>p) swap(a[i],a[gt--]); else i++; }
 qs(a,l,lt-1); qs(a,gt+1,r); }`,
'check-knight-tour-configuration':`bool checkValidGrid(vector<vector<int>>& g){ int n=g.size(); if(g[0][0]) return false;
 vector<pair<int,int>> p(n*n); for(int i=0;i<n;i++) for(int j=0;j<n;j++) p[g[i][j]]={i,j};
 for(int k=1;k<n*n;k++) if(abs((p[k].first-p[k-1].first)*(p[k].second-p[k-1].second))!=2) return false; return true; }`,
'binary-tree-inorder-traversal':`// Morris: O(1) space
vector<int> inorderTraversal(TreeNode* c){ vector<int> r; while(c){ if(!c->left){ r.push_back(c->val); c=c->right; continue; }
  TreeNode* p=c->left; while(p->right&&p->right!=c) p=p->right;
  if(!p->right){ p->right=c; c=c->left; } else { p->right=nullptr; r.push_back(c->val); c=c->right; } } return r; }`,
'maximum-depth-of-binary-tree':`int maxDepth(TreeNode* t){ return t?1+max(maxDepth(t->left),maxDepth(t->right)):0; }`,
'same-tree':`bool isSameTree(TreeNode* a,TreeNode* b){ if(!a||!b) return a==b; return a->val==b->val&&isSameTree(a->left,b->left)&&isSameTree(a->right,b->right); }`,
'subtree-of-another-tree':`bool same(TreeNode* a,TreeNode* b){ if(!a||!b) return a==b; return a->val==b->val&&same(a->left,b->left)&&same(a->right,b->right); }
bool isSubtree(TreeNode* t,TreeNode* s){ return t&&(same(t,s)||isSubtree(t->left,s)||isSubtree(t->right,s)); }`,
'diameter-of-binary-tree':`int best=0; int h(TreeNode* t){ if(!t) return 0; int l=h(t->left),r=h(t->right); best=max(best,l+r); return 1+max(l,r); }
int diameterOfBinaryTree(TreeNode* t){ h(t); return best; }`,
'lowest-common-ancestor-of-a-binary-tree':`TreeNode* lowestCommonAncestor(TreeNode* t,TreeNode* p,TreeNode* q){ if(!t||t==p||t==q) return t;
 auto l=lowestCommonAncestor(t->left,p,q),r=lowestCommonAncestor(t->right,p,q); return l&&r?t:(l?l:r); }`,
'construct-binary-tree-from-preorder-and-inorder-traversal':`int i=0; TreeNode* go(vector<int>& p,vector<int>& in,int l,int r){ if(l>r) return nullptr;
 auto t=new TreeNode(p[i++]); int m=find(in.begin(),in.end(),t->val)-in.begin(); t->left=go(p,in,l,m-1); t->right=go(p,in,m+1,r); return t; }
TreeNode* buildTree(vector<int>& p,vector<int>& in){ return go(p,in,0,in.size()-1); }`,
'binary-tree-paths':`void go(TreeNode* t,string p,vector<string>& r){ p+=to_string(t->val); if(!t->left&&!t->right){ r.push_back(p); return; }
 if(t->left) go(t->left,p+"->",r); if(t->right) go(t->right,p+"->",r); }
vector<string> binaryTreePaths(TreeNode* t){ vector<string> r; if(t) go(t,"",r); return r; }`,
'maximum-width-of-binary-tree':`int widthOfBinaryTree(TreeNode* t){ queue<pair<TreeNode*,unsigned long long>> q; q.push({t,0}); unsigned long long best=0;
 while(q.size()){ int n=q.size(); auto f=q.front().second,last=f; while(n--){ auto [x,i]=q.front(); q.pop(); last=i; i-=f;
   if(x->left) q.push({x->left,2*i}); if(x->right) q.push({x->right,2*i+1}); } best=max(best,last-f+1); } return best; }`,
'flatten-binary-tree-to-linked-list':`void flatten(TreeNode* t){ while(t){ if(t->left){ auto p=t->left; while(p->right) p=p->right;
  p->right=t->right; t->right=t->left; t->left=nullptr; } t=t->right; } }`,
'search-in-a-binary-search-tree':`TreeNode* searchBST(TreeNode* t,int v){ while(t&&t->val!=v) t=v<t->val?t->left:t->right; return t; }`,
'convert-sorted-array-to-binary-search-tree':`TreeNode* go(vector<int>& a,int l,int r){ if(l>r) return nullptr; int m=(l+r)/2; return new TreeNode(a[m],go(a,l,m-1),go(a,m+1,r)); }
TreeNode* sortedArrayToBST(vector<int>& a){ return go(a,0,a.size()-1); }`,
'validate-binary-search-tree':`bool go(TreeNode* t,long long lo,long long hi){ return !t||(t->val>lo&&t->val<hi&&go(t->left,lo,t->val)&&go(t->right,t->val,hi)); }
bool isValidBST(TreeNode* t){ return go(t,LLONG_MIN,LLONG_MAX); }`,
'minimum-distance-between-bst-nodes':`int prev_=-1,best=INT_MAX;
int minDiffInBST(TreeNode* t){ if(t){ minDiffInBST(t->left); if(prev_>=0) best=min(best,t->val-prev_); prev_=t->val; minDiffInBST(t->right); } return best; }`,
'lowest-common-ancestor-of-a-binary-search-tree':`TreeNode* lowestCommonAncestor(TreeNode* t,TreeNode* p,TreeNode* q){ while(true){
 if(p->val<t->val&&q->val<t->val) t=t->left; else if(p->val>t->val&&q->val>t->val) t=t->right; else return t; } }`,
'kth-smallest-element-in-a-bst':`int kthSmallest(TreeNode* t,int k){ stack<TreeNode*> s; while(true){ while(t){ s.push(t); t=t->left; }
 t=s.top(); s.pop(); if(--k==0) return t->val; t=t->right; } }`,
'construct-binary-search-tree-from-preorder-traversal':`int i=0; TreeNode* go(vector<int>& a,int hi){ if(i==a.size()||a[i]>hi) return nullptr;
 auto t=new TreeNode(a[i++]); t->left=go(a,t->val); t->right=go(a,hi); return t; }
TreeNode* bstFromPreorder(vector<int>& a){ return go(a,INT_MAX); }`,
'recover-binary-search-tree':`TreeNode *x=0,*y=0,*last=0;
void in(TreeNode* t){ if(!t) return; in(t->left); if(last&&last->val>t->val){ if(!x) x=last; y=t; } last=t; in(t->right); }
void recoverTree(TreeNode* t){ in(t); swap(x->val,y->val); }`,
'populating-next-right-pointers-in-each-node':`Node* connect(Node* t){ for(Node* l=t;l&&l->left;l=l->left) for(Node* p=l;p;p=p->next){
 p->left->next=p->right; if(p->next) p->right->next=p->next->left; } return t; }`,
'binary-search-tree-iterator':`class BSTIterator{ stack<TreeNode*> s; void push(TreeNode* t){ for(;t;t=t->left) s.push(t); } public:
 BSTIterator(TreeNode* t){ push(t); } int next(){ auto t=s.top(); s.pop(); push(t->right); return t->val; } bool hasNext(){ return s.size(); } };`,
'number-of-islands':`void sink(vector<vector<char>>& g,int i,int j){ if(i<0||j<0||i>=g.size()||j>=g[0].size()||g[i][j]!='1') return;
 g[i][j]='0'; sink(g,i+1,j); sink(g,i-1,j); sink(g,i,j+1); sink(g,i,j-1); }
int numIslands(vector<vector<char>>& g){ int c=0; for(int i=0;i<g.size();i++) for(int j=0;j<g[0].size();j++) if(g[i][j]=='1'){ c++; sink(g,i,j); } return c; }`,
'rotting-oranges':`int orangesRotting(vector<vector<int>>& g){ int m=g.size(),n=g[0].size(),fresh=0,t=0,d[5]={1,0,-1,0,1}; queue<pair<int,int>> q;
 for(int i=0;i<m;i++) for(int j=0;j<n;j++){ if(g[i][j]==2) q.push({i,j}); if(g[i][j]==1) fresh++; }
 while(q.size()&&fresh){ t++; for(int k=q.size();k--;){ auto [i,j]=q.front(); q.pop(); for(int x=0;x<4;x++){ int a=i+d[x],b=j+d[x+1];
    if(a>=0&&b>=0&&a<m&&b<n&&g[a][b]==1){ g[a][b]=2; fresh--; q.push({a,b}); } } } } return fresh?-1:t; }`,
'course-schedule-ii':`vector<int> findOrder(int n,vector<vector<int>>& p){ vector<vector<int>> g(n); vector<int> d(n),r;
 for(auto& e:p){ g[e[1]].push_back(e[0]); d[e[0]]++; } for(int i=0;i<n;i++) if(!d[i]) r.push_back(i);
 for(int i=0;i<r.size();i++) for(int v:g[r[i]]) if(!--d[v]) r.push_back(v); if(r.size()<n) r.clear(); return r; }`,
'course-schedule':`bool canFinish(int n,vector<vector<int>>& p){ vector<vector<int>> g(n); vector<int> d(n),q;
 for(auto& e:p){ g[e[1]].push_back(e[0]); d[e[0]]++; } for(int i=0;i<n;i++) if(!d[i]) q.push_back(i);
 for(int i=0;i<q.size();i++) for(int v:g[q[i]]) if(!--d[v]) q.push_back(v); return q.size()==n; }`,
'flood-fill':`void go(vector<vector<int>>& g,int i,int j,int o,int c){ if(i<0||j<0||i>=g.size()||j>=g[0].size()||g[i][j]!=o) return;
 g[i][j]=c; go(g,i+1,j,o,c); go(g,i-1,j,o,c); go(g,i,j+1,o,c); go(g,i,j-1,o,c); }
vector<vector<int>> floodFill(vector<vector<int>>& g,int r,int c,int col){ if(g[r][c]!=col) go(g,r,c,g[r][c],col); return g; }`,
'network-delay-time':`int networkDelayTime(vector<vector<int>>& e,int n,int k){ vector<vector<pair<int,int>>> g(n+1); for(auto& x:e) g[x[0]].push_back({x[1],x[2]});
 vector<int> d(n+1,INT_MAX); priority_queue<pair<int,int>> q; d[k]=0; q.push({0,k});
 while(q.size()){ auto [c,u]=q.top(); q.pop(); if(-c>d[u]) continue; for(auto [v,w]:g[u]) if(d[u]+w<d[v]){ d[v]=d[u]+w; q.push({-d[v],v}); } }
 int m=*max_element(d.begin()+1,d.end()); return m==INT_MAX?-1:m; }`,
'number-of-provinces':`void go(vector<vector<int>>& g,vector<int>& s,int u){ s[u]=1; for(int v=0;v<g.size();v++) if(g[u][v]&&!s[v]) go(g,s,v); }
int findCircleNum(vector<vector<int>>& g){ vector<int> s(g.size()); int c=0; for(int i=0;i<g.size();i++) if(!s[i]){ c++; go(g,s,i); } return c; }`,
'min-cost-to-connect-all-points':`int minCostConnectPoints(vector<vector<int>>& p){ int n=p.size(),res=0,u=0; vector<int> d(n,INT_MAX),used(n);
 for(int k=1;k<n;k++){ used[u]=1; int b=-1; for(int v=0;v<n;v++) if(!used[v]){ d[v]=min(d[v],abs(p[u][0]-p[v][0])+abs(p[u][1]-p[v][1])); if(b<0||d[v]<d[b]) b=v; }
  res+=d[b]; u=b; } return res; }`,
'cheapest-flights-within-k-stops':`int findCheapestPrice(int n,vector<vector<int>>& f,int s,int t,int k){ vector<int> d(n,1e9); d[s]=0;
 for(int i=0;i<=k;i++){ auto nd=d; for(auto& e:f) nd[e[1]]=min(nd[e[1]],d[e[0]]+e[2]); d=nd; } return d[t]==1e9?-1:d[t]; }`,
'critical-connections-in-a-network':`vector<vector<int>> g,res; vector<int> tin,low; int T=0;
void go(int u,int par){ tin[u]=low[u]=++T; for(int v:g[u]){ if(v==par) continue; if(!tin[v]){ go(v,u); low[u]=min(low[u],low[v]); if(low[v]>tin[u]) res.push_back({u,v}); } else low[u]=min(low[u],tin[v]); } }
vector<vector<int>> criticalConnections(int n,vector<vector<int>>& e){ g.resize(n); tin.resize(n); low.resize(n); for(auto& x:e){ g[x[0]].push_back(x[1]); g[x[1]].push_back(x[0]); } go(0,-1); return res; }`,
'climbing-stairs':`int climbStairs(int n){ int a=1,b=1; while(--n){ int c=a+b; a=b; b=c; } return b; }`,
'house-robber':`int rob(vector<int>& a){ int p=0,c=0; for(int x:a){ int n=max(c,p+x); p=c; c=n; } return c; }`,
'house-robber-ii':`int line(vector<int>& a,int l,int r){ int p=0,c=0; for(int i=l;i<r;i++){ int n=max(c,p+a[i]); p=c; c=n; } return c; }
int rob(vector<int>& a){ int n=a.size(); return n==1?a[0]:max(line(a,0,n-1),line(a,1,n)); }`,
'min-cost-climbing-stairs':`int minCostClimbingStairs(vector<int>& c){ int a=0,b=0; for(int i=2;i<=c.size();i++){ int x=min(b+c[i-1],a+c[i-2]); a=b; b=x; } return b; }`,
'L21':`int bookAllocation(vector<int>& a,int m){ if(m>a.size()) return -1; int l=*max_element(a.begin(),a.end()),h=accumulate(a.begin(),a.end(),0);
 while(l<h){ int x=(l+h)/2,k=1,s=0; for(int p:a){ if(s+p>x){ k++; s=0; } s+=p; } k<=m? h=x : l=x+1; } return l; }`,
'L22':`int painters(vector<int>& a,int m){ int l=*max_element(a.begin(),a.end()),h=accumulate(a.begin(),a.end(),0);
 while(l<h){ int x=(l+h)/2,k=1,s=0; for(int p:a){ if(s+p>x){ k++; s=0; } s+=p; } k<=m? h=x : l=x+1; } return l; }`,
'L23':`int aggressiveCows(vector<int>& a,int c){ sort(a.begin(),a.end()); int l=1,h=a.back()-a[0],best=0;
 while(l<=h){ int d=(l+h)/2,k=1,last=a[0]; for(int x:a) if(x-last>=d){ k++; last=x; } if(k>=c){ best=d; l=d+1; } else h=d-1; } return best; }`,
'L54':`long long inv(vector<int>& a,int l,int r){ if(l>=r) return 0; int m=(l+r)/2; long long c=inv(a,l,m)+inv(a,m+1,r);
 vector<int> t; int i=l,j=m+1; while(i<=m||j<=r){ if(j>r||(i<=m&&a[i]<=a[j])) t.push_back(a[i++]); else { c+=m-i+1; t.push_back(a[j++]); } }
 copy(t.begin(),t.end(),a.begin()+l); return c; }`,
'L141':`int frogJump(vector<int>& h){ int a=0,b=0; for(int i=1;i<h.size();i++){ int x=b+abs(h[i]-h[i-1]); if(i>1) x=min(x,a+abs(h[i]-h[i-2])); a=b; b=x; } return b; }`,
'L143':`double fractionalKnapsack(vector<pair<int,int>> v,int W){ // {value,weight}
 sort(v.begin(),v.end(),[](auto& a,auto& b){ return 1.0*a.first/a.second>1.0*b.first/b.second; });
 double r=0; for(auto [val,w]:v){ int t=min(w,W); r+=1.0*val*t/w; W-=t; } return r; }`,
'L144':`int knapsack(vector<int>& val,vector<int>& wt,int W){ vector<int> d(W+1);
 for(int i=0;i<val.size();i++) for(int w=W;w>=wt[i];w--) d[w]=max(d[w],d[w-wt[i]]+val[i]); return d[W]; }`});
