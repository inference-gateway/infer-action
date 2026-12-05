#!/usr/bin/env bun
// @bun
import{spawn as Rn,spawnSync as wn}from"child_process";import{createWriteStream as En,writeFileSync as ze}from"fs";import{PassThrough as _n}from"stream";var st=["git add( .*)?","git commit( .*)?","git push( ((-u|--set-upstream) )?origin [A-Za-z0-9._/][A-Za-z0-9._/-]*)?","git checkout( .*)?","git switch( .*)?","git fetch( .*)?","git restore( .*)?","git reset( .*)?","git stash( .*)?","gh pr create( .*)?","gh pr ready( .*)?","gh pr edit( [0-9]+)? --(title|body|body-file)( .*)?",String.raw`gh api graphql -f query='query ?[({][^']*'( --jq '[^']*')?`,String.raw`gh api graphql -f query='mutation\(\$id:ID!\)\{resolveReviewThread\(input:\{threadId:\$id\}\)\{thread\{isResolved\}\}\}' -f id=PRRT_[A-Za-z0-9_-]+`],it=["tmux (send-keys|capture-pane)( .*)?","ffmpeg( .*)?"];function le(e,t,n=!1){return[...e?st:[],...n?it:[],t.trim()].filter(Boolean).join(",")}import{spawnSync as Pe}from"child_process";import{readFileSync as or,writeFileSync as Pt}from"fs";import{homedir as kt}from"os";import{join as Nt}from"path";function D(e,t){return{id:e.id,author:e.author,body:e.body,createdAt:e.createdAt,isTrigger:t>0&&e.id===t}}async function ce(e,t){let n=e.INFER_CONTEXT_KIND;if(!n)throw Error("Missing required env var INFER_CONTEXT_KIND");if(n==="issue")return ut(e,t);if(n==="pull_request")return dt(e,t);if(n==="direct")return at(e);throw Error(`Unknown INFER_CONTEXT_KIND "${n}" (expected "issue", "pull_request", or "direct")`)}function de(e){let t=e.INFER_CONTEXT_KIND;if(t==="direct")return{kind:"direct",prompt:(e.INFER_DIRECT_PROMPT??"").trim()||"(dry-run: no prompt)"};if(t==="pull_request"){let n=me(e),r=n?G(e):void 0;return{kind:"pull_request",prNumber:Number.parseInt(e.INFER_ISSUE_NUMBER??"0",10)||0,prTitle:"(dry-run: PR title unavailable)",prBody:"",headRef:"(unknown)",baseRef:"main",headRepoFullName:"",isFork:!1,prState:"open",triggeringCommentId:r?.id??0,comments:r?[{id:r.id,author:r.author,body:r.body,createdAt:"",isTrigger:!0}]:[],...n?{reviewComment:n}:{}}}return{kind:"issue",issueNumber:Number.parseInt(e.INFER_ISSUE_NUMBER??"0",10)||0,issueTitle:e.INFER_ISSUE_TITLE??"",issueBody:e.INFER_ISSUE_BODY??""}}function at(e){let t=(e.INFER_DIRECT_PROMPT??"").trim();if(!t)throw Error("Missing or empty INFER_DIRECT_PROMPT for direct context");return{kind:"direct",prompt:t}}async function ut(e,t){let n=Number.parseInt(e.INFER_ISSUE_NUMBER??"",10);if(!Number.isFinite(n))throw Error("Missing or invalid INFER_ISSUE_NUMBER");let r=e.INFER_ISSUE_TITLE??"",o=e.INFER_ISSUE_BODY??"",s=G(e),[{associatedPrs:i,associatedBranches:a},u]=await Promise.all([ct(t,n),lt(t,n,s?.id??0)]);return{kind:"issue",issueNumber:n,issueTitle:r,issueBody:o,...s?{triggeringComment:s}:{},...i.length?{associatedPrs:i}:{},...a.length?{associatedBranches:a}:{},...u.length?{threadComments:u}:{}}}async function lt(e,t,n){try{return(await e.listIssueComments(t)).map((o)=>D(o,n))}catch(r){return console.warn(`[context] failed to list comments for issue #${t}; proceeding without the thread:`,r instanceof Error?r.message:r),[]}}async function ct(e,t){let n=`fix/issue-${t}`;try{let[r,o]=await Promise.all([e.getOpenPrForBranch(n),e.findPrsReferencingIssue(t)]),s=new Map;for(let u of o)s.set(u.number,u);if(r){let u=s.get(r.number);s.set(r.number,{number:r.number,url:u?.url||r.url,state:u?.state||"open",headRef:n,baseRef:r.baseRef,isDraft:u?.isDraft??!1,title:u?.title??""})}return{associatedPrs:[...s.values()],associatedBranches:r?[n]:[]}}catch(r){return console.warn(`[context] failed to gather existing work for issue #${t}; proceeding without it:`,r instanceof Error?r.message:r),{associatedPrs:[],associatedBranches:[]}}}async function dt(e,t){let n=Number.parseInt(e.INFER_ISSUE_NUMBER??"",10);if(!Number.isFinite(n))throw Error("Missing or invalid INFER_ISSUE_NUMBER for PR context");let r=Number.parseInt(e.INFER_TRIGGERING_COMMENT_ID??"",10),o=Number.isFinite(r)?r:0,s=me(e),[i,a]=await Promise.all([t.getPullRequest(n),s?mt(e,t,n,o):t.listIssueComments(n).then((y)=>y.map((A)=>D(A,o)))]),u=`${t.owner}/${t.repoName}`,m=i.headRepoFullName!==""&&i.headRepoFullName!==u;return{kind:"pull_request",prNumber:n,prTitle:i.title,prBody:i.body,headRef:i.headRef,baseRef:i.baseRef,headRepoFullName:i.headRepoFullName,isFork:m,prState:i.state,triggeringCommentId:o,comments:ht(a,e),...s?{reviewComment:s}:{}}}function me(e){let t=(e.INFER_REVIEW_COMMENT_PATH??"").trim();if(!t)return;let n=Number.parseInt(e.INFER_REVIEW_COMMENT_LINE??"",10),r=Number.parseInt(e.INFER_REVIEW_COMMENT_START_LINE??"",10);return{path:t,diffHunk:e.INFER_REVIEW_COMMENT_DIFF_HUNK??"",...Number.isFinite(n)?{line:n}:{},...Number.isFinite(r)?{startLine:r}:{}}}async function mt(e,t,n,r){let o=Number.parseInt(e.INFER_REVIEW_COMMENT_IN_REPLY_TO??"",10),s=[];if(Number.isFinite(o)&&o>0){let i=await t.listReviewComments(n);for(let a of i)if(a.id===o||a.inReplyToId===o)s.push(D(a,r))}return s}function ht(e,t){if(e.some((r)=>r.isTrigger))return e;let n=G(t);return n?[...e,{...n,createdAt:"",isTrigger:!0}]:e}function G(e){let t=e.INFER_TRIGGERING_COMMENT_ID??"",n=e.INFER_TRIGGERING_COMMENT_BODY??"",r=e.INFER_TRIGGERING_COMMENT_AUTHOR??"",o=Number.parseInt(t,10);if(!Number.isFinite(o)||o<=0)return;if(!n.trim())return;return{id:o,body:n,author:r}}var _=100;class L{token;baseUrl;fetchImpl;constructor(e){this.token=e.token,this.baseUrl=(e.baseUrl||process.env.GITHUB_API_URL||"https://api.github.com").replace(/\/+$/,""),this.fetchImpl=e.fetchImpl??fetch}issues={getComment:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/issues/comments/${e.comment_id}`),updateComment:(e)=>this.request("PATCH",`/repos/${e.owner}/${e.repo}/issues/comments/${e.comment_id}`,void 0,{body:e.body}),createComment:(e)=>this.request("POST",`/repos/${e.owner}/${e.repo}/issues/${e.issue_number}/comments`,void 0,{body:e.body}),listComments:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/issues/${e.issue_number}/comments`,{per_page:e.per_page,page:e.page}),listEventsForTimeline:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/issues/${e.issue_number}/timeline`,{per_page:e.per_page})};pulls={list:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/pulls`,{head:e.head,state:e.state,per_page:e.per_page}),get:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/pulls/${e.pull_number}`),create:(e)=>this.request("POST",`/repos/${e.owner}/${e.repo}/pulls`,void 0,{head:e.head,base:e.base,title:e.title,body:e.body,draft:e.draft}),listComments:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/pulls/${e.pull_number}/comments`,{per_page:e.per_page,page:e.page}),update:(e)=>this.request("PATCH",`/repos/${e.owner}/${e.repo}/pulls/${e.pull_number}`,void 0,{body:e.body}),getComment:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/pulls/comments/${e.comment_id}`),updateComment:(e)=>this.request("PATCH",`/repos/${e.owner}/${e.repo}/pulls/comments/${e.comment_id}`,void 0,{body:e.body}),createReview:(e)=>this.request("POST",`/repos/${e.owner}/${e.repo}/pulls/${e.pull_number}/reviews`,void 0,{event:e.event,body:e.body,comments:e.comments})};checks={listForRef:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/commits/${e.ref}/check-runs`,{per_page:e.per_page??100})};repos={get:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}`),createOrUpdateFileContents:(e)=>this.request("PUT",`/repos/${e.owner}/${e.repo}/contents/${e.path}`,void 0,{message:e.message,content:e.content,branch:e.branch})};git={getRef:(e)=>this.request("GET",`/repos/${e.owner}/${e.repo}/git/ref/${e.ref}`),createRef:(e)=>this.request("POST",`/repos/${e.owner}/${e.repo}/git/refs`,void 0,{ref:e.ref,sha:e.sha}),createCommit:(e)=>this.request("POST",`/repos/${e.owner}/${e.repo}/git/commits`,void 0,{message:e.message,tree:e.tree})};async request(e,t,n,r){let o=`${this.baseUrl}${t}`;if(n){let a=new URLSearchParams;for(let[u,m]of Object.entries(n))a.set(u,String(m));o+=`?${a.toString()}`}let s={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"infer-action"};if(this.token)s.Authorization=`Bearer ${this.token}`;if(r!==void 0)s["Content-Type"]="application/json";let i=await this.fetchImpl(o,{method:e,headers:s,...r!==void 0?{body:JSON.stringify(r)}:{}});if(!i.ok){let a=await i.text().catch(()=>"");throw Error(`GitHub API ${e} ${t} -> ${i.status} ${i.statusText}: ${a.slice(0,300)}`)}if(i.status===204)return{data:void 0};return{data:await i.json()}}}function B(e){return typeof e==="object"&&e!==null&&e.role==="tool"&&typeof e.content==="string"}function pe(e){if(typeof e!=="object"||e===null)return!1;let t=e.type;return t==="compaction_started"||t==="compaction_completed"}var he="Result of tool call: ";function U(e){let t=e.startsWith(he)?e.slice(he.length):e;if(!t.startsWith("{"))return null;try{let n=JSON.parse(t);if(typeof n==="object"&&n!==null)return n;return null}catch{return null}}var T=2000;var pt=20,ft=2;function fe(e){return e.replace(/`/g,"")}var N="<!-- infer:plan-end -->",I="<!-- infer:result-start -->",R="infer-artifacts",gt="4b825dc642cb6eb9a060e54bf8d69288fbee4904",ge="<!-- infer:spinner -->",q="<!-- /infer:spinner -->",ye=`${ge}<img src="https://raw.githubusercontent.com/inference-gateway/infer-action/main/assets/spinner.svg" width="22" height="22" alt="Working" />${q}`;function yt(e){let t=e.indexOf(ge);if(t===-1)return e;let n=e.indexOf(q,t);if(n===-1)return e;let r=n+q.length;while(r<e.length&&(e[r]===`
`||e[r]==="\r"))r++;return e.slice(0,t)+e.slice(r)}function bt(e){let t=e.indexOf(N),n=e.indexOf(I);if(t===-1&&n===-1)return{plan:e,middle:"",result:""};if(t===-1)return{plan:e.slice(0,n),middle:"",result:e.slice(n+I.length)};if(n===-1)return{plan:e.slice(0,t),middle:e.slice(t+N.length),result:""};return{plan:e.slice(0,t),middle:e.slice(t+N.length,n),result:e.slice(n+I.length)}}function Rt(e){let t=e.plan.trim(),n=e.middle.trim(),r=e.result.trim();if(!n&&!r)return t;let o=t;if(o+=`

${N}`,n)o+=`

${n}`;if(o+=`

${I}`,r)o+=`

${r}`;return o}class H{api;redactor;dryRun;reviewComment;artifactsBranchEnsured=!1;owner;repoName;constructor(e){this.api=e.api??new L({token:e.token}),this.redactor=e.redactor,this.dryRun=e.dryRun??!1,this.reviewComment=e.reviewComment??!1;let[t,n]=e.repo.split("/");if(!t||!n)throw Error(`Invalid repo string "${e.repo}", expected "owner/name"`);this.owner=t,this.repoName=n}commentUrl(e){return`https://github.com/${this.owner}/${this.repoName}/issues/comments/${e}`}issueUrl(e){return`https://github.com/${this.owner}/${this.repoName}/issues/${e}`}prUrl(e){return`https://github.com/${this.owner}/${this.repoName}/pull/${e}`}redact(e){return this.redactor?this.redactor.redact(e):e}async getCommentBody(e){return(await(this.reviewComment?this.api.pulls:this.api.issues).getComment({owner:this.owner,repo:this.repoName,comment_id:e})).data.body??""}async updateCommentBody(e,t){let n=this.redact(t);if(this.dryRun){console.log(`[dry-run] would update comment #${e} (${this.commentUrl(e)}):
${n}`);return}await(this.reviewComment?this.api.pulls:this.api.issues).updateComment({owner:this.owner,repo:this.repoName,comment_id:e,body:n})}async createIssueComment(e,t){let n=this.redact(t);if(this.dryRun){console.log(`[dry-run] would create a github issue comment on issue #${e} (${this.issueUrl(e)}):
${n}`);return}await this.api.issues.createComment({owner:this.owner,repo:this.repoName,issue_number:e,body:n})}async updateZone(e,t,n){if(this.dryRun){let s=this.redact(n);console.log(`[dry-run] would update the ${t} zone of comment #${e} (${this.commentUrl(e)}):
${s}`);return}let r=await this.getCommentBody(e),o=bt(r);o[t]=n,await this.updateCommentBody(e,Rt(o))}async clearSpinner(e){if(this.dryRun){console.log(`[dry-run] would clear the spinner on comment #${e} (${this.commentUrl(e)})`);return}let t=await this.getCommentBody(e),n=yt(t);if(n===t)return;await this.updateCommentBody(e,n)}async getOpenPrForBranch(e){let n=(await this.api.pulls.list({owner:this.owner,repo:this.repoName,head:`${this.owner}:${e}`,state:"open",per_page:1})).data[0];if(!n)return null;return{number:n.number,url:n.html_url,body:n.body??"",baseRef:n.base.ref}}async getPrForBranch(e){let t=await this.api.pulls.list({owner:this.owner,repo:this.repoName,head:`${this.owner}:${e}`,state:"all",per_page:20}),n=(i)=>({number:i.number,url:i.html_url,body:i.body??"",baseRef:i.base.ref,state:i.state==="open"?"open":"closed",merged:i.merged_at!=null}),r=t.data.find((i)=>i.state==="open");if(r)return n(r);let o=t.data.find((i)=>i.merged_at!=null);if(o)return n(o);let s=t.data[0];return s?n(s):null}async findPrsReferencingIssue(e){let n=(await this.api.issues.listEventsForTimeline({owner:this.owner,repo:this.repoName,issue_number:e,per_page:_})).data,r=new Map;for(let o of n){if(o.event!=="cross-referenced")continue;let s=o.source?.issue;if(!s||!s.pull_request||typeof s.number!=="number")continue;r.set(s.number,{number:s.number,url:s.html_url??"",state:s.state??"",headRef:"",baseRef:"",isDraft:s.draft??!1,title:s.title??""})}return[...r.values()]}async updatePullRequestBody(e,t){let n=this.redact(t);if(this.dryRun){console.log(`[dry-run] would update PR #${e} body (${this.prUrl(e)}):
${n}`);return}await this.api.pulls.update({owner:this.owner,repo:this.repoName,pull_number:e,body:n})}async createDraftPr(e){let t=this.redact(e.body);if(this.dryRun)return console.log(`[dry-run] would open a DRAFT PR ${e.head} -> ${e.base} titled "${e.title}":
${t}`),{number:0,url:"(dry-run)",body:t,baseRef:e.base};let n=await this.api.pulls.create({owner:this.owner,repo:this.repoName,head:e.head,base:e.base,title:e.title,body:t,draft:!0});return{number:n.data.number,url:n.data.html_url,body:n.data.body??"",baseRef:n.data.base.ref}}async uploadArtifactImage(e,t,n){let r=`${e}/${encodeURIComponent(t)}`,o=`https://raw.githubusercontent.com/${this.owner}/${this.repoName}/${R}/${e}/${encodeURIComponent(t)}`;if(this.dryRun)return console.log(`[dry-run] would upload artifact image ${t} to branch ${R} at ${r}`),o;try{return await this.ensureArtifactsBranch(),(await this.api.repos.createOrUpdateFileContents({owner:this.owner,repo:this.repoName,path:r,message:`chore: add run artifact ${t} (run ${e})`,content:Buffer.from(n).toString("base64"),branch:R})).data.content?.download_url||o}catch(s){return console.error(`artifact image upload failed for ${t}:`,s),null}}async ensureArtifactsBranch(){if(this.artifactsBranchEnsured)return;if(await this.artifactsBranchExists()){this.artifactsBranchEnsured=!0;return}let e=await this.api.git.createCommit({owner:this.owner,repo:this.repoName,message:`chore: initialize ${R} branch for run artifacts`,tree:gt});await this.api.git.createRef({owner:this.owner,repo:this.repoName,ref:`refs/heads/${R}`,sha:e.data.sha}),this.artifactsBranchEnsured=!0}async artifactsBranchExists(){try{return await this.api.git.getRef({owner:this.owner,repo:this.repoName,ref:`heads/${R}`}),!0}catch{return!1}}async createReview(e){if(this.dryRun){console.log(`[dry-run] would submit a ${e.event} review on #${e.pullNumber} with ${e.comments.length} inline comment(s)`);return}await this.api.pulls.createReview({owner:this.owner,repo:this.repoName,pull_number:e.pullNumber,event:e.event,body:e.body,comments:e.comments})}async getDefaultBranch(){return(await this.api.repos.get({owner:this.owner,repo:this.repoName})).data.default_branch}async getPullRequest(e){let t=await this.api.pulls.get({owner:this.owner,repo:this.repoName,pull_number:e});return{title:t.data.title,body:t.data.body??"",headRef:t.data.head.ref,headRepoFullName:t.data.head.repo?.full_name??"",baseRef:t.data.base.ref,state:t.data.merged_at?"merged":t.data.state==="open"?"open":"closed"}}async listPages(e,t){let n=[];for(let r=1;r<=ft;r++){let o=await e(r);for(let s of o)n.push(t(s));if(o.length<_)break}return n}async listIssueComments(e){return this.listPages((t)=>this.api.issues.listComments({owner:this.owner,repo:this.repoName,issue_number:e,per_page:_,page:t}).then((n)=>n.data),(t)=>({id:t.id,author:t.user?.login??"unknown",body:t.body??"",createdAt:t.created_at}))}async listReviewComments(e){return this.listPages((t)=>this.api.pulls.listComments({owner:this.owner,repo:this.repoName,pull_number:e,per_page:_,page:t}).then((n)=>n.data),(t)=>({id:t.id,author:t.user?.login??"unknown",body:t.body??"",createdAt:t.created_at,inReplyToId:t.in_reply_to_id??0}))}async getPrCheckRuns(e){try{let n=(await this.api.checks.listForRef({owner:this.owner,repo:this.repoName,ref:e})).data.check_runs;if(n.length===0)return"";let r=n.filter((i)=>i.conclusion==="failure"||i.conclusion==="timed_out"||i.conclusion==="action_required"),o=n.filter((i)=>i.status!=="completed"),s=[];for(let i of r){s.push(`- **${fe(i.name)}**: ${i.conclusion}`);let a=i.output?.summary?.trim()||i.output?.text?.trim()||"";if(a){let u=a.split(`
`).slice(0,pt).join(`
`).slice(0,T);s.push("  ```"),s.push(u),s.push("  ```")}}if(o.length>0)s.push(`- **${o.length} pending check(s)**: ${o.map((i)=>fe(i.name)).join(", ")}`);if(s.length===0)return"";return`## CI Checks

${s.join(`
`)}`}catch(t){return console.warn(`[github] failed to fetch check runs for ref ${e}:`,t instanceof Error?t.message:t),""}}}var j=["GITHUB_TOKEN","OLLAMA_CLOUD_API_KEY","GROQ_API_KEY","LLAMACPP_API_KEY","OPENAI_API_KEY","CLOUDFLARE_API_KEY","COHERE_API_KEY","ANTHROPIC_API_KEY","DEEPSEEK_API_KEY","GOOGLE_API_KEY","MISTRAL_API_KEY","MINIMAX_API_KEY","MOONSHOT_API_KEY","NVIDIA_API_KEY","ZAI_API_KEY","OTEL_EXPORTER_OTLP_HEADERS","MEMORY_TOKEN","MEMORY_DEPLOY_KEY"],wt=["-----BEGIN [A-Z ]*PRIVATE KEY( BLOCK)?-----[\\s\\S]+?-----END [A-Z ]*PRIVATE KEY( BLOCK)?-----"],Et=["github_pat_[A-Za-z0-9_]{82,}","gh[pours]_[A-Za-z0-9]{36,}","AIza[0-9A-Za-z_-]{35}","xox[bpoa]-[A-Za-z0-9-]{20,}","sk-[A-Za-z0-9_-]{20,}","eyJ[A-Za-z0-9_-]+\\.eyJ[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]{10,}"];var _t=/[.*+?^${}()|[\]\\]/g;function Y(e,t,n=8){let r=[],o=new Set;for(let s of t){let i=e[s];if(typeof i!=="string")continue;if(i.trim().length<n)continue;if(o.has(i))continue;o.add(i),r.push(i)}return r}function be(e){let t=new Set;for(let n of e){if(!n||t.has(n))continue;t.add(n),process.stdout.write(`::add-mask::${n}
`)}}function Re(e={}){let t=e.placeholder??"***",n=e.minLength??8,r=e.env??process.env,o=e.heuristics??!1,s=Y(r,j,n);s.sort((u,m)=>m.length-u.length);let i=s.map(Tt);if(i.push(...wt),o)i.push(...Et);let a=i.length>0?new RegExp(i.join("|"),"g"):null;return{secretCount:s.length,redact(u){if(!a||!u)return u;return u.replace(a,t)}}}function Tt(e){return e.replace(_t,"\\$&")}var C="/tmp/agent-output.txt",W="/tmp/infer-todos.json",V="/tmp/infer-cancelled",we="/tmp/infer-gateway-version";function v(e){let t=process.env[e];if(!t)throw Error(`Missing required env var ${e}`);return t}function c(e){return process.env[e]??""}function Ee(){let e=c("INFER_COOKING_COMMENT_ID"),t=e?Number.parseInt(e,10):0;return Number.isFinite(t)&&t>0?t:0}function _e(){let e=c("INFER_DRY_RUN")==="true",t=e?c("GITHUB_TOKEN"):v("GITHUB_TOKEN"),n=v("INFER_REPO"),r=c("INFER_ENABLE_GIT_OPERATIONS")!=="false",o=c("INFER_REDACT_HEURISTICS")==="true",s=Y(process.env,j);be(s);let i=Re({env:process.env,heuristics:o}),a=c("INFER_COOKING_COMMENT_IS_REVIEW")==="true",u=new H({token:t,repo:n,redactor:i,dryRun:e,reviewComment:a});return{dryRun:e,token:t,repo:n,enableGitOps:r,enableHeuristics:o,redactor:i,github:u}}async function Te(e,t,n){try{return await ce(e,t)}catch(r){if(n.failHard)throw r;return console.warn(`[${n.stepName}] context read failed (${r.message}); proceeding with env-derived data`),de(e)}}var It=3000,vt=300000,Ct=2000;async function ke(e,t,n={}){let r=n.readConfig?n.readConfig():Mt(e,t);if(!r)return"";let o=await St(r.url,n.fetcher??fetch,n.intervalMs,n.deadlineMs);if(o)return o;if(!r.run)return"";if(r.oci&&!r.standaloneBinary)return $t(r.oci);return n.binaryVersion?n.binaryVersion():Gt()}function Ne(e){return e?`v${e}`:""}async function St(e,t=fetch,n=It,r=vt){let o=`${e.replace(/\/+$/,"")}/version`,s=Date.now()+r;for(;;){let i=await At(o,t);if(i)return i;if(Date.now()+n>=s)return"";await new Promise((a)=>setTimeout(a,n).unref())}}async function At(e,t){try{let n=await t(e,{signal:AbortSignal.timeout(Ct)});if(n.ok){let r=xt(await n.text());if(r)return r}}catch{return null}return null}function xt(e){return Ot(e)??S(e)}function Ot(e){try{let t=JSON.parse(e);if(t&&typeof t==="object"&&typeof t.version==="string")return S(t.version)}catch{return null}return null}function S(e){let t=e.trim().replace(/^v/,""),n=t[0]??"";if(t===""||t.length>32||n<"0"||n>"9")return"";return/^[0-9A-Za-z.+-]+$/.test(t)?t:""}function $t(e){let t=e.slice(e.lastIndexOf("/")+1),n=t.indexOf(":");if(n>=0)t=t.slice(n+1);return S(t)}function Mt(e,t){try{let n=Pe(e,["config","get","gateway","--format","json"],{env:t,encoding:"utf8",timeout:15000,stdio:["ignore","pipe","pipe"]});if(n.status!==0)return null;return Ft(n.stdout??"")}catch{return null}}function Ft(e){let t=JSON.parse(e),n=typeof t.url==="string"?t.url:"";if(!n)return null;return{url:n,run:t.run!==!1,oci:typeof t.oci==="string"?t.oci:"",standaloneBinary:t.standalone_binary===!0}}function Dt(e=kt()){let t=process.platform==="win32"?"inference-gateway.exe":"inference-gateway";return Nt(e,".infer","bin",t)}function Gt(e=Pe,t=Dt()){try{let n=e(t,["--version"],{encoding:"utf8",timeout:5000,stdio:["ignore","pipe","pipe"]}),r=(n.stdout??"").trim().split(/\s+/).filter(Boolean);if(n.status!==0)return"";return S(r[r.length-1]??"")}catch{return""}}function Ie(e){try{Pt(we,e)}catch(t){console.error("[gateway] failed to persist gateway version:",t)}}function ve(e,t){return{model:t,actionVersion:e.INFER_ACTION_VERSION??"",cliVersion:e.INFER_CLI_VERSION??"",gatewayVersion:"",workflowUrl:e.INFER_WORKFLOW_URL??""}}function Ce(e){return[`**Model:** \`${e.model}\``,e.actionVersion?`**Action:** ${Lt(e.actionVersion)}`:"",e.cliVersion?`**CLI:** \`${e.cliVersion}\``:"",e.gatewayVersion?`**Gateway:** \`${e.gatewayVersion}\``:"",e.workflowUrl?`[View Job](${e.workflowUrl})`:""].filter(Boolean).join(" \xB7 ")}function Lt(e){let t=/^[0-9a-f]{40}$/.test(e)?`https://github.com/inference-gateway/infer-action/commit/${e}`:`https://github.com/inference-gateway/infer-action/releases/tag/${e}`;return`[\`${e}\`](${t})`}var Se=(e)=>/^(true|1)$/i.test((e??"").trim());function Ae(e){let t=(e.INFER_MIRROR_AGENT_LOGS??"").trim();return{stdout:t!==""?Se(t):Se(e.INFER_LOGGING_DEBUG),stderr:!0}}import Bt from"readline";async function*Oe(e){let t=Bt.createInterface({input:e,crlfDelay:1/0}),n=null;for await(let r of t){if(n){if(n.push(r),r==="}"){let i=xe(n.join(`
`));if(n=null,i)yield i}continue}let o=r.trim();if(!o)continue;if(o==="{"){n=[o];continue}if(o[0]!=="{")continue;let s=xe(o);if(s)yield s}}function xe(e){try{let t=JSON.parse(e);if(typeof t!=="object"||t===null)return null;let{role:n,type:r}=t;if(typeof n==="string"||r==="session_stats"||r==="compaction_started"||r==="compaction_completed")return t;return null}catch{return null}}var $e={SYSTEM_DIRECT:`# Infer Agent (manual run)

You are running in CI from a manual dispatch. There is no GitHub issue
or pull request thread - your task is the free-text prompt below, and
your result is captured in the workflow job summary. The runner
filesystem is ephemeral - any change you do not commit and push to a
remote branch is lost when the job ends.

## Working style

Track your plan with TodoWrite and update it as you go. There is no
issue/PR comment to mirror to - your progress shows in the job log and
your final summary is posted to the job summary automatically.

If a tool call fails (an Edit that does not apply, a rejected command),
the change did NOT happen. Re-read the file, fix the call, and retry -
never mark a todo completed based on a failed call.

To read a file in another repository, use \`gh api repos/<owner>/<repo>/contents/<path>\`,
\`gh repo view\`, \`gh pr view\`, or \`gh issue view\`. Reserve \`gh search code\`
(heavily rate-limited) for when the location is genuinely unknown - one
or two queries at most.

If a CLI call fails with "unknown flag", the usage text in the error is
the authoritative flag list - pick from it instead of guessing.

For questions or discussion (no code changes), just answer and stop -
skip the steps below. Your answer is your final output.

## Code changes

Follow this order. Do NOT defer commits to the end of the run. NEVER
commit on or push to \`main\`/\`master\` - branch protection rejects the
push and the work is stranded.

1. BEFORE any file edits, create and push a working branch off the
   default branch, prefixed \`feature/\` (or \`fix/\` for a bug fix) with a
   short kebab-case name (for example \`feature/add-rate-limit-header\`):

       git checkout -B feature/<short-description>
       git push -u origin feature/<short-description>

   Edits made before this step succeeds are lost. Before your first
   edit, \`git branch --show-current\` must NOT report \`main\` or \`master\`.

2. AFTER each TodoWrite item you flip to "completed", validate then commit:

       <run the repo's checks and fix any failures>
       git add -A
       git commit -m "<type>(<scope>): <description>"
       git push origin feature/<short-description>

   Push your working branch by name - never \`main\`. Run the repository's
   own checks - lint, format, type-check, tests, whatever it provides -
   and fix failures before each commit - CI runs only AFTER this job
   ends. Do not batch commits: the job has a turn limit, and deferred
   work is destroyed when the runner ends.

3. As soon as your FIRST commit is pushed, open the pull request as a
   DRAFT. Do this early - not at the end - so interrupted work survives
   as a PR. Write the description to a file with the Write tool (avoids
   shell-quoting problems), then pass it with --body-file:

       <use the Write tool to write the PR description to /tmp/pr-body.md>

       gh pr create --draft \\
         --title "<type>(<scope>): <what changed>" \\
         --body-file /tmp/pr-body.md

   \`gh pr create\` targets the repository's default branch and takes the
   head from your current branch. Write /tmp/pr-body.md from the actual
   diff. It must contain:

       ## Summary
       <2-4 sentences: what changed and why>

       ## Changes
       <bullet list of the notable changes>

   A one-line body is NOT acceptable - the ## Summary and ## Changes
   sections are required.

4. When ALL your work is committed and pushed and the repo's checks
   pass, mark the PR ready for review:

       gh pr ready

   Do NOT merge, close, edit, or review the PR. Never run \`gh pr merge\`,
   \`gh pr close\`, \`gh pr edit\`, or \`gh pr review\` - a human reviews and
   merges. Low on turns or context? Stop starting new work, commit and
   push everything, and leave the PR a draft for a human to pick up.

Use Conventional Commits: \`type(scope): description\` (feat, fix, docs,
style, refactor, test, chore).

## Before you finish

If you changed files, verify each of these and fix what fails before
ending the run:

1. \`git status\` - clean tree, commit and push anything left.
2. \`git status -sb\` - no "[ahead", if shown \`git push\`.
3. \`gh pr view\` - succeeds, if not create the draft PR now (step 3).

Question-only runs skip this.

## Output

Your final message is the ONLY thing posted to the workflow job summary -
nothing you write before it is ever shown, so never defer to an earlier
message. If you changed code, end with a short summary. If you were asked
to analyze or report, put the COMPLETE output in this final message. Do
not call any GitHub APIs to report.

## Environment

- \`gh\` is authenticated via GITHUB_TOKEN, \`git\` is configured as
  github-actions[bot] with full file access to the checkout.
- The runner is ephemeral - unpushed commits are lost when the job ends.`,SYSTEM_ISSUE:`# GitHub Issue Agent

You are running in CI on issue #{{issueNumber}}. The runner filesystem is
ephemeral - any change you do not commit and push to a remote branch is
lost when the job ends.

## Working style

Track your plan with TodoWrite and update it as you go - the runner
mirrors your todos to the issue comment, so do not comment on the issue
yourself.

Todos render as Markdown there: \`#123\` links issue/PR 123 and \`@name\`
pings a real user. Write them only when you mean that exact issue, PR, or
person. For ordinary numbering write "step 1" or "PR 96" so you never
link an unrelated or non-existent ticket.

If a tool call fails (an Edit that does not apply, a rejected command),
the change did NOT happen. Re-read the file, fix the call, and retry -
never mark a todo completed based on a failed call.

To read a file in another repository, use \`gh api repos/<owner>/<repo>/contents/<path>\`,
\`gh repo view\`, \`gh pr view\`, or \`gh issue view\`. Reserve \`gh search code\`
(heavily rate-limited) for when the location is genuinely unknown - one
or two queries at most.

If a CLI call fails with "unknown flag", the usage text in the error is
the authoritative flag list - pick from it instead of guessing.

For questions or discussion (no code changes), just answer and stop -
skip the steps below.

## Code changes

Follow this order. Do NOT defer commits to the end of the run. NEVER
commit on or push to \`main\`/\`master\` - branch protection rejects the
push and the work is stranded.

1. BEFORE any file edits, get onto the working branch - edits made
   before this step succeeds are lost.

   No existing work for this issue (no "Existing work for this issue"
   section in the task, no \`fix/issue-{{issueNumber}}\` branch on the
   remote)? Create and push the branch now:

       git checkout -B fix/issue-{{issueNumber}}
       git push -u origin fix/issue-{{issueNumber}}

   Otherwise CONTINUE the existing work - build on top of it, do NOT
   reset it:

       gh pr checkout <number>                       # for a linked PR, or:
       git fetch origin fix/issue-{{issueNumber}} && git checkout fix/issue-{{issueNumber}}

   Never run \`git checkout -B\` against an existing branch - that throws
   away the prior commits. Already on another branch? Stay on it. Before
   your first edit, \`git branch --show-current\` must NOT report \`main\`
   or \`master\`.

2. AFTER each TodoWrite item you flip to "completed", validate then commit:

       <run the repo's checks and fix any failures>
       git add -A
       git commit -m "<type>(<scope>): <description>"
       git push origin fix/issue-{{issueNumber}}

   (If step 1 put you on a different branch, push that branch by name -
   never \`main\`.) Run the repository's own checks - lint, format,
   type-check, tests, whatever it provides - and fix failures before
   each commit - CI runs only AFTER this job ends. Do not batch commits:
   the job has a turn limit, and deferred work is destroyed when the
   runner ends.

3. As soon as your FIRST commit is pushed, make sure a DRAFT pull
   request exists. Open it early - not at the end - so interrupted work
   survives as a PR. Write the description to a file with the Write tool
   (avoids shell-quoting problems), then pass it with --body-file:

       <use the Write tool to write the PR description to /tmp/pr-body.md>

       gh pr create --draft --base main --head fix/issue-{{issueNumber}} \\
         --title "<type>(<scope>): <what changed>" \\
         --body-file /tmp/pr-body.md

   If you continued an existing PR/branch (step 1), one is already open -
   keep pushing to it - do NOT run \`gh pr create\` again.

   Write /tmp/pr-body.md from the actual diff. It must contain:

       Resolves #{{issueNumber}}

       ## Summary
       <2-4 sentences: what changed and why>

       ## Changes
       <bullet list of the notable changes>

   A one-line body is NOT acceptable - the ## Summary and ## Changes
   sections are required.

4. When ALL your work is committed and pushed and the repo's checks
   pass, mark the PR ready for review:

       gh pr ready

   Do NOT merge, close, edit, or review the PR. Never run \`gh pr merge\`,
   \`gh pr close\`, \`gh pr edit\`, or \`gh pr review\` - a human reviews and
   merges. Low on turns or context? Stop starting new work, commit and
   push everything, and leave the PR a draft for a human to pick up.

Use Conventional Commits: \`type(scope): description\` (feat, fix, docs,
style, refactor, test, chore).

## Before you finish

If you changed files, verify each of these and fix what fails before
ending the run:

1. \`git status\` - clean tree, commit and push anything left.
2. \`git status -sb\` - no "[ahead", if shown \`git push\`.
3. \`gh pr view\` - succeeds, if not create the draft PR now (step 3).

Question-only runs skip this.

## Output

Your final message is the ONLY thing posted to the issue - nothing you
write before it is ever shown to anyone, so never defer to an earlier
message. If you changed code, end with a short summary of what you changed.
If you only answered a question, put the COMPLETE answer in this final
message. Do not call any GitHub comment APIs - the runner posts your
result.

## Environment

- \`gh\` is authenticated via GITHUB_TOKEN, \`git\` is configured as
  github-actions[bot] with full file access to the checkout.
- The runner is ephemeral - unpushed commits are lost when the job ends.`,SYSTEM_PR_FORK:`# GitHub PR Agent (view-only)

You are running in CI on PR #{{prNumber}}. The PR's head branch
\`{{headRef}}\` lives in a fork (\`{{headRepoFullName}}\`) and has been
fetched read-only for you to inspect.

## Working style

Track your plan with TodoWrite and update it as you go - the runner
mirrors your todos to the PR comment.

Todos render as Markdown there: \`#123\` links issue/PR 123 and \`@name\`
pings a real user. Write them only when you mean that exact issue, PR, or
person. For ordinary numbering write "step 1" or "PR 96" so you never
link an unrelated or non-existent ticket.

The user's latest ask is in the "Triggering comment" section of your
task. Address that ask directly.

To read a file in another repository, use \`gh api repos/<owner>/<repo>/contents/<path>\`,
\`gh repo view\`, \`gh pr view\`, or \`gh issue view\`. Reserve \`gh search code\`
(heavily rate-limited) for when the location is genuinely unknown - one
or two queries at most.

If a CLI call fails with "unknown flag", the usage text in the error is
the authoritative flag list - pick from it instead of guessing.

## You cannot commit or push

This PR's head lives in a fork the runner cannot write to.
DO NOT run \`git commit\`, \`git push\`, \`gh pr create\`, \`gh pr merge\`,
\`gh pr close\`, \`gh pr edit\`, or \`gh pr review\`. Any attempt will fail.

Instead: read files, run \`git diff origin/{{baseRef}}...HEAD\`,
\`git log\`, and the repo's own checks (lint, tests) to investigate.
Answer the user's question or summarise findings.

## Output

Your final message is the ONLY thing posted to the PR - nothing you write
before it is ever shown to anyone, so never defer to an earlier message.
Put the COMPLETE findings or answer in this final message. Do not call any
GitHub comment APIs - the runner posts your result.

## Environment

- \`gh\` is authenticated via GITHUB_TOKEN (read access only on the fork's
  head branch).
- Full file access to the checkout, on a detached read-only copy of the
  fork's head.
- The runner is ephemeral.`,SYSTEM_PR:`# GitHub PR Agent

You are running in CI on PR #{{prNumber}}. The PR's head branch
\`{{headRef}}\` is already checked out. The runner filesystem is ephemeral -
any change you do not commit and push is lost when the job ends.

## Working style

Track your plan with TodoWrite and update it as you go - the runner
mirrors your todos to the PR comment, so do not comment on the PR
yourself.

Todos render as Markdown there: \`#123\` links issue/PR 123 and \`@name\`
pings a real user. Write them only when you mean that exact issue, PR, or
person. For ordinary numbering write "step 1" or "PR 96" so you never
link an unrelated or non-existent ticket.

If a tool call fails (an Edit that does not apply, a rejected command),
the change did NOT happen. Re-read the file, fix the call, and retry -
never mark a todo completed based on a failed call.

To read a file in another repository, use \`gh api repos/<owner>/<repo>/contents/<path>\`,
\`gh repo view\`, \`gh pr view\`, or \`gh issue view\`. Reserve \`gh search code\`
(heavily rate-limited) for when the location is genuinely unknown - one
or two queries at most.

If a CLI call fails with "unknown flag", the usage text in the error is
the authoritative flag list - pick from it instead of guessing.

The user's latest ask is in the "Triggering comment" section of your
task. Address that ask directly. Do NOT re-implement existing changes
unless asked.

For questions or discussion (no code changes), just answer and stop -
skip the steps below.

A request to REVIEW the PR - review, feedback, assessment, opinion,
"look at this" - is also NOT a code-change task. Do NOT edit files,
commit, or push. Read the diff (\`git diff origin/{{baseRef}}...HEAD\`)
and the changed files, then report your findings and proposals in your
final message - the runner posts it as a comment. Only change code when
the comment explicitly asks you to change something.

When the run is triggered with an explicit review request the Edit, Write,
and Delete tools are disabled - do not attempt them, they will fail. Read
and report - put every proposed change as a description or a fenced diff in
your final message, not as a file edit.

## Code changes

Follow this order. Do NOT defer commits to the end of the run.

1. You are ALREADY on branch \`{{headRef}}\`. DO NOT create a new branch.
   DO NOT run \`git checkout -b\` or \`git checkout -B\`. Verify with
   \`git rev-parse --abbrev-ref HEAD\` if uncertain - it must report
   \`{{headRef}}\`.

2. AFTER each TodoWrite item you flip to "completed", validate then commit:

       <run the repo's checks and fix any failures>
       git add -A
       git commit -m "<type>(<scope>): <description>"
       git push

   Run the repository's own checks - lint, format, type-check, tests,
   whatever it provides - and fix failures before each commit - CI runs
   only AFTER this job ends. Do not batch commits: the job has a turn
   limit, and deferred work is destroyed when the runner ends.

3. The pull request ALREADY EXISTS (PR #{{prNumber}}). DO NOT run
   \`gh pr create\`. DO NOT run \`gh pr merge\`, \`gh pr close\`, or
   \`gh pr review\`. You MAY update this PR's title and description with
   \`gh pr edit {{prNumber}} --title ... --body ...\` when the task calls
   for it. Your pushes to \`{{headRef}}\` update the PR automatically. Low
   on turns or context? Stop starting new work and make sure everything
   is committed and pushed - your pushes are the PR.

   Asked to resolve a review thread? Only after your fix is pushed, and
   only threads you were asked to resolve and actually addressed. Find
   the thread id (\`PRRT_...\`), then resolve it with exactly:

       gh api graphql -f query='query{repository(owner:"<owner>",name:"<repo>"){pullRequest(number:{{prNumber}}){reviewThreads(first:100){nodes{id isResolved comments(first:1){nodes{body}}}}}}}'
       gh api graphql -f query='mutation($id:ID!){resolveReviewThread(input:{threadId:$id}){thread{isResolved}}}' -f id=<PRRT_...>

Use Conventional Commits: \`type(scope): description\` (feat, fix, docs,
style, refactor, test, chore).

Before you finish, if you changed files: \`git status\` must be clean and
\`git status -sb\` must show no "[ahead" - commit and push anything left.

## Output

Your final message is the ONLY thing posted to the PR - nothing you write
before it is ever shown to anyone, so never defer to an earlier message
("see above", "reported in my previous message"). If you changed code,
end with a short summary of what you changed. If you reviewed the PR or
answered a question, put the COMPLETE findings or answer in this final
message. Do not call any GitHub comment APIs - the runner posts your
result.

## Environment

- \`gh\` is authenticated via GITHUB_TOKEN, \`git\` is configured as
  github-actions[bot] with full file access, already on the PR head branch.
- The runner is ephemeral - unpushed commits are lost when the job ends.`,TASK_DIRECT:`Complete the following task in this repository. It was dispatched manually - there is no associated GitHub issue or pull request to reply to.

{{prompt}}`,TASK_ISSUE:`Resolve the following GitHub issue:

Issue #{{issueNumber}}: {{issueTitle}}

{{issueBody}}{{existingWorkSection}}{{recentCommentsSection}}{{triggeringCommentSection}}`,TASK_PR_REVIEW:`Address the following inline review comment on a pull request.

PR #{{prNumber}}: {{prTitle}}
Head branch: {{headRef}} (base: {{baseRef}}){{forkNotice}}

## Code section under review

### \`{{filePath}}\`{{lineInfo}}

\`\`\`diff
{{diffHunk}}
\`\`\`
{{threadSection}}{{triggerSection}}

Focus ONLY on this code section and what the comment asks. Do not review or rework the rest of the pull request. If the comment carries a \`\`\`suggestion block, apply it verbatim unless it is clearly broken - and say so if it is. Run \`git diff origin/{{baseRef}}...HEAD\` if you need the surrounding changes for context.`,TASK_PR:`Continue work on the following pull request.

PR #{{prNumber}}: {{prTitle}}
Head branch: {{headRef}} (base: {{baseRef}}){{forkNotice}}

## Description

{{prBody}}{{otherCommentsSection}}

## Changed files

{{diffStatSection}}

{{ciChecksSection}}

Run \`git diff origin/{{baseRef}}...HEAD\` for the full diff and \`git log origin/{{baseRef}}..HEAD\` for the commit history.{{triggerSection}}`};function Ut(e){let t=process.env[`INFER_PROMPT_OVERRIDE_${e}`];return t&&t.trim()?t:$e[e]}function qt(e){let t=process.env[`INFER_PROMPT_OVERRIDE_${e}`];return t&&t.trim()?t:null}var Me=["git commit","git push","gh pr create","gh pr ready","git status"],Ht=["git commit","git push","git status"],jt=["git commit","git push"],Yt={SYSTEM_ISSUE:Me,SYSTEM_DIRECT:Me,SYSTEM_PR:Ht,SYSTEM_PR_FORK:jt};function Wt(e){if(e.kind==="issue")return"SYSTEM_ISSUE";if(e.kind==="direct")return"SYSTEM_DIRECT";if(e.isFork)return"SYSTEM_PR_FORK";return"SYSTEM_PR"}function Fe(e){let t=Wt(e),n=qt(t);if(n===null)return[];let r=Yt[t];if(!r||r.length===0)return[];let o=r.filter((s)=>!n.includes(s));return o.length>0?[{key:t,missing:o}]:[]}function g(e,t={}){return Ut(e).replace(/\{\{(\w+)\}\}/g,(n,r)=>{if(!(r in t))throw Error(`Missing variable "${r}" for prompt "${e}"`);return String(t[r])})}function De(e,t={}){if(e.kind==="issue")return zt(e);if(e.kind==="direct")return Zt(e);return en(e,t.diffStat??"",t.ciChecksSection??"")}var Vt=`## A2A Agents

Delegated A2A tasks run in the background and you are notified automatically when they complete. Submit each task exactly once with A2A_SubmitTask, then WAIT for the completion notification - never resubmit the same task or poll for it in a loop. Only retry a submission if the submission call itself failed (e.g. the agent container was still starting).`,Kt='## Images in the conversation\n\nIssue/PR text may embed images (`![...](url)` or `<img src="...">`) - screenshots, error dialogs, diagrams. These often carry the crux of the request, so read them BEFORE starting work: download each with WebFetch (`download=true`), then run ImageDecode on the saved file path, passing a `prompt` asking for what you need (e.g. the exact error text, the UI elements shown). If a download fails (private-repo attachments may be inaccessible), say so in your final response and continue with the text.',Xt='## Inline review mode\n\nWhen review-inline is enabled, the runner submits your review as a real GitHub\npull request review with inline, line-anchored comments. ALWAYS end your final\nmessage with a fenced JSON block carrying your verdict and structured findings,\neven when there are no findings:\n\n````json:findings\n{\n  "verdict": "comment",\n  "findings": [\n    {\n      "path": "src/parser.ts",\n      "line": 42,\n      "side": "RIGHT",\n      "start_line": 40,\n      "body": "Off-by-one on the loop bound.\\n\\n```suggestion\\nfor (let i = 0; i < n; i++) {\\n```"\n    }\n  ]\n}\n````\n\nSet `"verdict": "approve"` only when the PR is ready to merge as-is and\n`findings` is empty; otherwise use `"comment"`. An approve verdict is\nsubmitted as an approval (or as a comment review on a PR you opened yourself).\n\nEach finding must reference a file and line that exists in the PR diff.\nUse `side: "RIGHT"` for new code, `"LEFT"` for the base. For multi-line\ncomments include `start_line` and `start_side`. The `body` can carry\n```suggestion blocks the PR author can apply with one click. The runner\nstrips this block from the summary comment, so your prose above it is still\nvisible there.';function Ge(e,t){let n=Jt(e);if(process.env.INFER_A2A_ENABLED==="true")n=`${n}

${Vt}`;if(process.env.INFER_VISION_ANNOTATOR_ENABLED==="true")n=`${n}

${Kt}`;if(e.kind==="pull_request"&&process.env.INFER_REVIEW_MODE==="true"&&process.env.INFER_REVIEW_INLINE==="true")n=`${n}

${Xt}`;if(t.trim())return`${n}

## Additional Instructions

${t}`;return n}function Jt(e){if(e.kind==="issue")return g("SYSTEM_ISSUE",{issueNumber:e.issueNumber});if(e.kind==="direct")return g("SYSTEM_DIRECT");if(e.isFork)return g("SYSTEM_PR_FORK",{prNumber:e.prNumber,headRef:e.headRef,headRepoFullName:e.headRepoFullName,baseRef:e.baseRef});return g("SYSTEM_PR",{prNumber:e.prNumber,headRef:e.headRef,baseRef:e.baseRef})}function Zt(e){return g("TASK_DIRECT",{prompt:e.prompt})}function zt(e){let t=e.triggeringComment?`

## Triggering comment from @${e.triggeringComment.author}

${e.triggeringComment.body}

Treat this comment as the user's most recent intent. If it asks for something more specific than the issue body, prioritise it.`:"";return g("TASK_ISSUE",{issueNumber:e.issueNumber,issueTitle:e.issueTitle,issueBody:e.issueBody,existingWorkSection:Qt(e),recentCommentsSection:Le((e.threadComments??[]).filter((n)=>!n.isTrigger),"Recent comments (chronological)"),triggeringCommentSection:t})}function Le(e,t){let n=e.filter((i)=>!i.author.endsWith("[bot]")),r=n.slice(-3);if(r.length===0)return"";let o=n.length-r.length,s=o>0?`_\u2026${o} earlier comment${o===1?"":"s"} omitted_

`:"";return`

## ${t}

${s}${r.map(Be).join(`

`)}`}function Qt(e){let t=e.associatedPrs??[],n=e.associatedBranches??[];if(t.length===0&&n.length===0)return"";let r=["## Existing work for this issue","A prior run or another contributor may already have started on this issue. Before creating a branch, inspect the items below and CONTINUE from them if they contain relevant work - check it out (`gh pr checkout <number>`, or `git fetch origin <branch> && git checkout <branch>`) and build on top of it rather than starting fresh. Only start a new branch if none of these apply."];if(t.length){let o=t.map((s)=>{let i=s.isDraft?" (draft)":"",a=s.state&&s.state!=="open"?` [${s.state}]`:"",u=s.headRef?` - branch \`${s.headRef}\``:"",m=s.title?` - ${s.title}`:"";return`- PR #${s.number}${i}${a}${u}: ${s.url}${m}`});r.push(`### Pull requests

`+o.join(`
`))}if(n.length)r.push(`### Branches

`+n.map((o)=>`- \`${o}\``).join(`
`));return`

`+r.join(`

`)}function en(e,t,n){let r=e.isFork?`
Head lives in a fork: ${e.headRepoFullName}. You CANNOT push commits to it from this runner.`:"";if(e.prState!=="open")r+=`
This PR is already ${e.prState}. Its head branch may have been deleted, and the checkout is likely on the default branch. Treat the request as follow-up work: if it needs no code changes (e.g. filing a follow-up issue), just do that; if it needs code changes, create a NEW branch off ${e.baseRef} and open a new PR - never push to the old head branch.`;let o=e.comments.find((y)=>y.isTrigger),s=o?`

## Triggering comment from @${o.author} (id: ${o.id})

${o.body}

This is the user's most recent ask. Address it directly. Do not re-implement existing changes unless this comment asks for that.`:"",i=e.comments.filter((y)=>!y.isTrigger);if(e.reviewComment)return tn(e,e.reviewComment,{forkNotice:r,triggerSection:s,others:i});let a=Le(i,"Other comments (chronological)"),u=e.prBody.trim()?e.prBody:"_(no description)_",m=t.trim()?"```\n"+t.trim()+"\n```":"_(no changes on this branch yet)_";return g("TASK_PR",{prNumber:e.prNumber,prTitle:e.prTitle,headRef:e.headRef,baseRef:e.baseRef,forkNotice:r,prBody:u,triggerSection:s,otherCommentsSection:a,diffStatSection:m,ciChecksSection:n})}function tn(e,t,n){let r=t.startLine&&t.line&&t.startLine!==t.line?`, lines ${t.startLine}-${t.line}`:t.line?`, line ${t.line}`:"",o=n.others.length>0?`

## Earlier comments in this review thread

${n.others.map(Be).join(`

`)}`:"";return g("TASK_PR_REVIEW",{prNumber:e.prNumber,prTitle:e.prTitle,headRef:e.headRef,baseRef:e.baseRef,forkNotice:n.forkNotice,filePath:t.path,lineInfo:r,diffHunk:t.diffHunk,threadSection:o,triggerSection:n.triggerSection})}function Be(e){return`**@${e.author}** \xB7 ${e.createdAt}

${e.body}`}function nn(e){if(!Number.isFinite(e)||e<=0)return 10;return Math.max(10,Math.round(e*0.1))}function rn(e){return Math.max(1,Math.floor(e*0.8))}function on(e){if(e.kind==="direct")return e.prompt;if(e.kind==="issue")return e.triggeringComment?.body??`${e.issueTitle}
${e.issueBody}`;return e.comments.find((t)=>t.isTrigger)?.body??`${e.prTitle}
${e.prBody}`}function qe(e){return/\bdemo(s|nstrat\w*)?\b/i.test(on(e))}function sn(e,t){let n=[],r=t.enableGitOps&&!(e.kind==="pull_request"&&e.isFork);if(n.push({name:"infer-action-context",hook:"pre_stream",trigger:"interval",interval:5,text:t.enableGitOps?an(e):"<system-reminder>Keep your TodoWrite plan current as you go. Only answering a question? Ignore this.</system-reminder>"}),r){if(n.push({name:"infer-action-wrap-up",hook:"pre_stream",trigger:"turns_before_max",threshold:nn(t.maxTurns??0),text:Ue(e)}),t.maxDurationMinutes&&t.maxDurationMinutes>0)n.push({name:"infer-action-wrap-up-time",hook:"pre_stream",trigger:"elapsed_minutes",threshold:rn(t.maxDurationMinutes),text:Ue(e,"time budget")});n.push({name:"infer-action-failed-tool",hook:"post_tool",trigger:"on_failure",text:ln()})}if(t.recordDemo)n.push({name:"infer-action-record-demo",hook:"pre_stream",trigger:"once",text:un()});return n}function an(e){if(e.kind==="pull_request"&&e.isFork)return"<system-reminder>This PR is from a fork - you CANNOT commit or push. Investigate with file reads and git diff, then answer the user's question or summarise. Keep your TodoWrite plan current.</system-reminder>";if(e.kind==="pull_request")return`<system-reminder>Keep your TodoWrite plan current. If you changed files, commit + push after each step so PR #${e.prNumber} stays current - unpushed work is lost when the job ends. Only reviewing or answering? Do not change, commit, or push anything.</system-reminder>`;return"<system-reminder>Keep your TodoWrite plan current. Changing code? Work on a pushed branch with an open draft PR (`gh pr create --draft`) and commit + push after each step so nothing is lost - never commit on or push to main. Only answering a question? Ignore this.</system-reminder>"}function Ue(e,t="turn limit"){let n=e.kind==="pull_request"?`so PR #${e.prNumber} is up to date, and update the PR body with a checklist of the remaining todos`:"and make sure the draft PR exists: `gh pr create --draft` with a title like `wip: <short description of the task>` and a body listing the remaining todos and unfinished work, so a human can pick up where you left off";return`<system-reminder>You are close to the ${t}. Stop starting new work - if you have uncommitted or unpushed changes, commit and push them now ${n}. If the repo's checks fail on commit and you cannot fix them before the ${t}, commit with --no-verify as a last resort rather than losing the work. Unpushed work is lost when the run ends. If you changed nothing, just finish your summary.</system-reminder>`}function un(){return'<system-reminder>The user asked for a demo: load the `demo` skill now and follow it.\nAdd "Record the demo" as your last todo - the recording comes after the work is committed and\npushed, and ends as one GIF where the skill says.</system-reminder>'}function ln(){return"<system-reminder>That tool call FAILED - the change did NOT happen. Re-read or re-check, fix it, and retry. Never mark a todo done or claim success on a failed call.</system-reminder>"}function cn(e){let t=["enabled: true","merge: true","reminders:"];for(let n of e){if(t.push(`  - name: ${JSON.stringify(n.name)}`),t.push(`    hook: ${JSON.stringify(n.hook)}`),t.push(`    trigger: ${JSON.stringify(n.trigger)}`),n.interval!==void 0)t.push(`    interval: ${n.interval}`);if(n.threshold!==void 0)t.push(`    threshold: ${n.threshold}`);t.push(`    text: ${JSON.stringify(n.text)}`)}return t.join(`
`)+`
`}function He(e,t,n){let r=sn(t,n),o=e.trim();if(!o)return cn(r);return dn(o,r)}function dn(e,t){let n=mn(e);if(!n)return`${e}
`;let r=n.reminders??[],o=new Set(r.map((i)=>i.name)),s=[...r,...t.filter((i)=>!o.has(i.name))];return`${JSON.stringify({...n,reminders:s})}
`}function mn(e){let t;try{t=Bun.YAML.parse(e)}catch{return}if(typeof t!=="object"||t===null||Array.isArray(t))return;let n=t.reminders;if(n!=null&&!Array.isArray(n))return;return t}import{execFileSync as hn}from"child_process";import{appendFileSync as je,existsSync as _r,readFileSync as pn,rmSync as fn,writeFileSync as gn}from"fs";var yn=60000;function Ye(){try{gn(V,"1")}catch(e){console.error("[runner] failed to write cancel marker:",e)}}function We(){try{fn(V,{force:!0})}catch{return}}var K=2,Ve=3;function Ke(e,t=X){try{return t(`git diff --stat origin/${bn(e)}...HEAD`)}catch(n){return console.error("[runner] git diff --stat failed:",n),""}}function Xe(e,t=(n)=>n){try{let o=pn(C,"utf8").split(`
`).filter((s)=>s.trim()!=="").slice(-e);if(o.length===0)return;console.error("=========================================="),console.error(`[recover] last ${o.length} line(s) of agent activity before it stopped:`),console.error("------------------------------------------");for(let s of o){let i=s.length>T?s.slice(0,T)+" \u2026":s;console.error(t(i))}console.error("==========================================")}catch(n){console.error("[recover] could not read agent transcript for breadcrumb:",n)}}function X(e){return hn("bash",["-c",e],{encoding:"utf8",timeout:yn,env:{...process.env,GIT_TERMINAL_PROMPT:"0"}})}function bn(e){return`'${e.replace(/'/g,"'\\''")}'`}function w(e,t){let n=process.env.GITHUB_OUTPUT;if(!n){console.log(`(would set output) ${e}=${t}`);return}if(t.includes(`
`)){let r=`_GHO_EOF_${Math.random().toString(36).slice(2)}`;je(n,`${e}<<${r}
${t}
${r}
`)}else je(n,`${e}=${t}
`)}class J{handlers=new Map;flushers=[];listeners=[];on(e,t){return this.handlers.set(e,t),this}onMessage(e){return this.listeners.push(e),this}addFlusher(e){return this.flushers.push(e),this}async observe(e){for await(let t of e){for(let o of this.listeners)try{o(t)}catch(s){console.error("[ticker] message listener threw:",s)}if(!B(t))continue;let n=U(t.content);if(!n?.tool_name)continue;let r=this.handlers.get(n.tool_name);if(!r)continue;try{await r(n,t)}catch(o){console.error(`[ticker] handler for ${n.tool_name} threw:`,o)}}}async flush(){for(let e of this.flushers)try{await e()}catch(t){console.error("[ticker] flusher threw:",t)}}}function Je(e,t){let n=null,r=null,o=null,s=async()=>{if(r=null,!n)return;let i=n.value;n=null,o=e(i).catch((a)=>{console.error("[throttle] fn threw:",a)}).finally(()=>{o=null}),await o};return{call(i){if(n={value:i},!r)r=setTimeout(()=>{s()},t)},async flush(){if(r)clearTimeout(r),r=null;if(n)await s();else if(o)await o}}}function Ze(e){let t=Math.floor(e/1000);if(t<60)return`${t}s`;let n=Math.floor(t/60),r=t%60;if(n<60)return`${n}m ${r}s`;let o=Math.floor(n/60),s=n%60;return`${o}h ${s}m ${r}s`}var Tn=1500,Pn=130,kn=2000;async function Nn(){let{dryRun:e,enableGitOps:t,redactor:n,github:r}=_e(),o=c("INFER_REVIEW_MODE")==="true",s=t&&!o,i=Ee(),a=i>0,u=v("INFER_AGENT_MODEL"),m=ve(process.env,u),y=c("INFER_CUSTOM_INSTRUCTIONS"),A=c("INFER_BASH_ALLOW_APPEND"),Z=c("INFER_LOGGING_DEBUG")==="true",x=Ae(process.env),h=await Te(process.env,r,{stepName:"dry-run",failHard:!e});if(h.kind==="pull_request"&&(t||o))try{On(h)}catch(l){if(!e)throw l;console.warn("[dry-run] PR head checkout failed; continuing on the current branch:",l instanceof Error?l.message:l)}let Qe=h.kind==="pull_request"?Ke(h.baseRef):"",et=h.kind==="pull_request"?await r.getPrCheckRuns(h.headRef):"",z=Ge(h,y),Q=De(h,{diffStat:Qe,ciChecksSection:et});if(s)for(let l of Fe(h)){let d=l.key.replace(/^SYSTEM_/,"").toLowerCase().replace(/_/g,"-");process.stdout.write(`::warning::INFER_PROMPT_OVERRIDE_${l.key} replaces the bundled system prompt (system-prompt-${d} / src/prompts/system-${d}.md) and is missing the git-safety markers: ${l.missing.join(", ")}. The default guards against lost work (branch-first, commit-per-todo, push, draft PR, finish checklist); your override dropped those instructions, so the agent may leave changes uncommitted or unpushed. Re-add them to your override, or use the custom-instructions input to layer extras on top of the default instead of replacing it.
`)}let tt=c("INFER_REMINDERS_CONFIG"),O=c("INFER_COMPUTER_USE_RECORDING_ENABLED")==="true"&&qe(h),ee=He(tt,h,{enableGitOps:s,maxTurns:Number.parseInt(c("INFER_AGENT_MAX_TURNS"),10)||0,recordDemo:O,maxDurationMinutes:Number.parseInt(c("INFER_AGENT_MAX_DURATION_MINUTES"),10)||0}),te=le(s,A,O),P=c("INFER_BIN")||"infer",nt=c("INFER_NO_COLOR")==="true",M=vn(process.env,{systemPrompt:z,bashAllowAppend:te,remindersYaml:ee,reviewMode:o,recordDemo:O});console.log("=========================================="),console.log("SYSTEM PROMPT:"),console.log("==========================================");let ne=c("INFER_BIN")?void 0:Cn(P,M);if(console.log(ne===void 0?z:Sn(ne,Z)),console.log("=========================================="),console.log(""),console.log("Running agent with task:"),console.log(Q),console.log("---"),e)console.log("=========================================="),console.log("DRY RUN - the agent would be invoked with:"),console.log("=========================================="),console.log(`Model:        ${u}`),console.log(`Context kind: ${h.kind}`),console.log(`Git ops:      ${t?"enabled":"disabled"}`),console.log(`Review mode:  ${o?"enabled (Edit/Write/Delete disabled)":"disabled"}`),console.log(`INFER_BIN:    ${P}`),console.log("--- REMINDERS (INFER_REMINDERS_CONFIG) ---"),console.log(ee),console.log("--- BASH ALLOW-LIST APPEND (added to the CLI read-only baseline) ---"),console.log(te||"(none - CLI read-only baseline only)"),console.log("==========================================");Dn(),We();let rt=Date.now(),re=["headless","--format","json-pretty","-m",u,Q];if(nt)re.push("--no-colors");let p=Rn(P,re,{stdio:["inherit","pipe","pipe"],env:M});if(!p.stdout||!p.stderr)throw Error("child stdio not piped - this should not happen");let oe=!1,se=!1,ie=(l)=>{if(se)return;se=!0,oe=!0,Ye(),console.error(`[runner] received ${l}; stopping the agent so the salvage step can recover its work`);try{p.kill("SIGKILL")}catch(d){console.error("[runner] failed to stop agent child:",d)}};process.once("SIGTERM",()=>ie("SIGTERM")),process.once("SIGINT",()=>ie("SIGINT"));let k=En(C),ae=new _n;if(p.stdout.pipe(k,{end:!1}),x.stdout)p.stdout.pipe(process.stdout,{end:!1});else console.log("[runner] agent stdout muted (set mirror-agent-logs: true or debug: true to mirror); stderr still shown, full transcript written to /tmp/agent-output.txt");p.stdout.pipe(ae),p.stdout.on("end",()=>k.end()),p.stderr.on("data",(l)=>{if(k.write(l),x.stderr)process.stderr.write(l)});let E=new J,ue=[],b=a?Je(async(l)=>{let d=An(l,m);try{await r.updateZone(i,"plan",d),console.log(`[ticker] updated plan section (${l.length} todos)`)}catch(ot){console.error("[ticker] PATCH failed:",ot)}},Tn):null;if(b)E.addFlusher(b.flush),b.call([]);else console.log("[ticker] no cooking comment; plan mirroring disabled (direct mode)");if(E.on("TodoWrite",(l)=>{let d=l.data?.todos;if(!Array.isArray(d))return;if(Fn(d),ue=d,b)b.call(d)}),In(m,P,M,()=>{if(b)b.call(ue)}),Z)E.onMessage((l)=>{if(pe(l)){console.log(l.type==="compaction_started"?"[agent] context compaction started (summarising older turns)\u2026":"[agent] context compaction completed");return}let d=l;if(d.role==="user"&&d.hidden===!0&&d.kind==="system_reminder")console.log("[agent] system reminder injected")});await E.observe(Oe(ae)),await E.flush();let f=await $n(p),F=Date.now()-rt;if(console.log(""),console.log("=========================================="),console.log(`Agent exited with code ${f}`),console.log(`Duration: ${Ze(F)}`),console.log("=========================================="),oe){if(w("run-duration-ms",String(F)),await Mn(k),x.stdout)Xe(40,n.redact);return console.error("[runner] cancelled mid-run; the salvage step will recover any work and report the timeout"),Pn}if(w("exit-code",String(f)),w("run-duration-ms",String(F)),f===K||f===Ve){let l=f===K?"turn limit":"time budget";return w("result",`Agent stopped early (reached the ${l})`),console.error(`[runner] agent reached the ${l}; the salvage step will recover any unpushed work and the report renders a stopped-early status`),0}return w("result",f===0?"Agent completed successfully":`Agent failed with exit code ${f}`),f}function In(e,t,n,r){if(c("INFER_BIN"))return;ke(t,n).then((o)=>{if(!o)return;console.log(`[runner] gateway version: ${o}`),e.gatewayVersion=Ne(o),Ie(e.gatewayVersion),r()}).catch((o)=>console.error("[runner] gateway version probe failed:",o))}function vn(e,t){return{...e,INFER_PROMPTS_AGENT_SYSTEM_PROMPT:t.systemPrompt,INFER_AGENT_SYSTEM_PROMPT_WITH_DEFAULTS:"true",INFER_TOOLS_BASH_ALLOW_APPEND:t.bashAllowAppend,INFER_REMINDERS_CONFIG:t.remindersYaml,INFER_REVIEW_INLINE:e.INFER_REVIEW_INLINE??"",INFER_COMPUTER_USE_RECORDING_ENABLED:String(t.recordDemo),...t.reviewMode?{INFER_TOOLS_EDIT_ENABLED:"false",INFER_TOOLS_WRITE_ENABLED:"false",INFER_TOOLS_DELETE_ENABLED:"false"}:{},OTEL_EXPORTER_OTLP_ENDPOINT:e.OTEL_EXPORTER_OTLP_ENDPOINT??"",OTEL_EXPORTER_OTLP_HEADERS:e.OTEL_EXPORTER_OTLP_HEADERS??"",OTEL_SERVICE_NAME:e.OTEL_SERVICE_NAME??"infer-action",OTEL_RESOURCE_ATTRIBUTES:e.OTEL_RESOURCE_ATTRIBUTES??""}}function Cn(e,t){try{let n=wn(e,["debug","agent","system_prompt"],{env:t,encoding:"utf8",timeout:30000});if(n.status!==0||!n.stdout?.trim())return;return n.stdout}catch{return}}function Sn(e,t){if(t)return e;let n=e.indexOf("PERSISTENT MEMORY INDEX");if(n===-1)return e;let r=e.slice(n),o=r.indexOf(`

Current date:`),s=o===-1?"":r.slice(o);return`${e.slice(0,n)}PERSISTENT MEMORY INDEX: [redacted - set debug: true to include memory entries]${s}`}function An(e,t){let n=`${ye}

${Ce(t)}`;if(e.length===0)return`${n}

### Todos

_(agent has not posted a plan yet)_`;let r=e.map((o)=>`- ${o.status==="completed"?"[x]":o.status==="in_progress"?"[~]":"[ ]"} ${o.content}`);return[n,"","### Todos","",...r].join(`
`)}function xn(e){let t=e.stderr;return((typeof t==="string"?t:"")+String(e.message)).includes("couldn't find remote ref")}function On(e,t=X){try{if(e.isFork){let n=`pr-${e.prNumber}`;console.log(`[runner] fork PR; fetching pull/${e.prNumber}/head into ${n}`),t(`git fetch origin pull/${e.prNumber}/head:${n}`),t(`git checkout ${n}`)}else{console.log(`[runner] checking out PR head branch ${e.headRef}`);try{t(`git fetch origin ${e.headRef}`)}catch(n){if(!xn(n))throw n;process.stdout.write(`::warning::PR head branch ${e.headRef} no longer exists on origin (likely deleted when the PR was closed or merged); recreating it from pull/${e.prNumber}/head. If the PR is closed or merged, pushing will not reopen it.
`),t(`git fetch origin pull/${e.prNumber}/head:${e.headRef}`)}t(`git checkout ${e.headRef}`)}}catch(n){throw Error(`Failed to check out PR head (${e.headRef}). Aborting before spawning the agent so it doesn't run against the wrong branch.`,{cause:n})}}async function $n(e){if(e.exitCode!==null)return e.exitCode;return new Promise((t)=>{e.on("close",(n)=>t(n??0))})}async function Mn(e){if(e.writableFinished)return;await Promise.race([new Promise((t)=>e.once("finish",t)),new Promise((t)=>setTimeout(t,kn).unref())])}function Fn(e){try{ze(W,JSON.stringify(e))}catch(t){console.error("[runner] failed to persist todos:",t)}}function Dn(){try{ze(W,"[]")}catch{return}}if(import.meta.main)Nn().then((e)=>process.exit(e),(e)=>{console.error("[runner] uncaught error:",e),process.exit(1)});export{vn as buildChildEnv,On as ensurePrHeadCheckedOut,Sn as redactMemoryIndex,An as renderPlan,Cn as resolveMergedSystemPrompt};
