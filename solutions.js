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
