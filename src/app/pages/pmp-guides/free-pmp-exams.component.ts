import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {PMP_GUIDE_STYLES} from './pmp-guide-styles';

/** Free PMP practice exams and study tools on PMPORT. Static text so it is also in the pre-built HTML. */
@Component({
  standalone:true,selector:'app-free-pmp-exams',imports:[RouterLink],
  template:`
  <article class="page guide">
    <a routerLink="/resources" class="back">← Knowledge Lake</a>
    <header class="article-hero">
      <img src="free-pmp-practice-exams.webp" alt="A PMP practice exam question card with a correct answer, a four-hour exam timer and a results chart" width="1600" height="900" fetchpriority="high">
      <div class="hero-overlay">
        <p class="eyebrow">PMP exam prep · Comparison</p>
        <h1>Free PMP Practice Exams and Study Tools (2026)</h1>
        <p class="hero-lead">Five free PMPORT resources for PMP practice, what each one gives you, and how to use them together.</p>
        <p class="byline">Md Alamgir Hossain, PMP® · Updated December 14, 2026 · 7-minute read</p>
      </div>
    </header>

    <section class="card">
      <p>Practice exams are the most important part of PMP preparation. They train you to read long scenarios, choose the best answer under time pressure and think the way PMI expects. Everything on this page is free, original PMPORT material, and none of it needs an account.</p>
      <p>Each resource below does a different job: full mock exams, short daily sets, guided steps, project maths and the exam mindset. Used together, they cover the exam that started on July 9, 2026, with its People, Process and Business Environment domains.</p>
    </section>

    <section id="table">
      <p class="eyebrow">At a glance</p>
      <h2>Free PMP practice on PMPORT</h2>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Table: Free PMP practice on PMPORT"><table class="data">
        <thead><tr><th>Resource</th><th>What you get</th><th>Time</th><th>Best for</th></tr></thead>
        <tbody>
          <tr><td><a routerLink="/pm-faciliter/pmp-exam-simulator"><strong>PMP Exam Simulator</strong></a></td><td>1,260 questions in 7 full 180-question exams, with an explanation for every answer</td><td>Up to 240 minutes per mock</td><td>Full-length timed practice and results by domain</td></tr>
          <tr><td><a routerLink="/daily-practice"><strong>Daily Practice</strong></a></td><td>5 new exam-style questions a day, a term of the day and a streak</td><td>About 5 minutes</td><td>Keeping the habit going on busy days</td></tr>
          <tr><td><a routerLink="/journeys/pmp-exam"><strong>PMP Exam Journey</strong></a></td><td>8 guided steps from the exam outline to a full mock, with points and badges</td><td>Self-paced</td><td>Knowing what to do next</td></tr>
          <tr><td><a routerLink="/pm-calculators"><strong>Project maths calculators</strong></a></td><td>Earned value, PERT, risk EMV and communication channels, with worked results</td><td>A few minutes each</td><td>The formula questions</td></tr>
          <tr><td><a routerLink="/resources/111-essential-pmp-mindsets"><strong>111 Essential PMP Mindsets</strong></a></td><td>How PMI expects a project manager to think in scenario questions</td><td>A long read</td><td>Choosing the best answer, not just a correct one</td></tr>
        </tbody>
      </table></div>
      <p class="note">All questions on PMPORT are original practice material written by a PMP-certified project manager to PMI's public exam content outline. They are not official PMI questions.</p>
    </section>

    <section id="reviews">
      <p class="eyebrow">In detail</p>
      <h2>What each resource is good for</h2>

      <h3>1. PMP Exam Simulator: 1,260 free questions, no account</h3>
      <p>PMPORT offers seven full-length practice exams, each with 180 original scenario questions across the People, Process and Business Environment domains. You can take a full mock exam with timed sections, case studies and breaks, or use practice mode to drill one domain or task, with the explanation shown straight away. Results are shown by domain, so you can see where to focus. Your progress stays in your browser, and you don't need to sign up.</p>

      <h3>2. Daily Practice: five questions a day</h3>
      <p>Daily Practice gives you five new exam-style questions every day, with an explanation for each answer and a term of the day. Choose the project management track to get PMP and CAPM questions. It takes about five minutes, and your streak shows how consistent you are. On days when a full mock is impossible, this keeps your exam reasoning sharp.</p>

      <h3>3. PMP Exam Journey: a guided path</h3>
      <p>The journey turns preparation into eight clear steps: understand the exam, read the study plan, learn the mindsets, answer daily questions, learn the critical path, practise earned value, finish a practice set and pass a full mock. Each step earns points, and the page remembers what you have done, so you always know the next step.</p>

      <h3>4. Project maths calculators: check your formulas</h3>
      <p>The exam still asks about earned value, three-point estimates, expected monetary value and communication channels. Work a question by hand, then enter the same numbers in the <a routerLink="/pm-calculators/earned-value-calculator">earned value</a>, <a routerLink="/pm-calculators/pert-three-point-estimate-calculator">PERT</a>, <a routerLink="/pm-calculators/risk-emv-calculator">risk EMV</a> or <a routerLink="/pm-calculators/communication-channels-calculator">communication channels</a> calculator to check your answer and see what each result means.</p>

      <h3>5. 111 Essential PMP Mindsets: think like PMI</h3>
      <p>Most PMP questions have two answers that look right. The mindsets guide explains the reasoning PMI rewards, such as delivering value, collaborating with the team, tailoring the approach and acting within your authority before you escalate. It also shows what to do when two answers look correct. Read it before your first full mock, then again when you review the questions you got wrong.</p>
    </section>

    <section id="how">
      <p class="eyebrow">Strategy</p>
      <h2>How to use free practice exams well</h2>
      <ol>
        <li><strong>Start with a short diagnostic.</strong> 40 to 60 questions in practice mode show your weakest domain.</li>
        <li><strong>Study by domain, then practise by domain.</strong> Follow the <a routerLink="/resources/pmp-study-guide-8-week-plan">8-week PMP study plan</a>.</li>
        <li><strong>Take at least three full timed exams.</strong> 180 questions in 240 minutes builds the stamina you need.</li>
        <li><strong>Review twice as long as you test.</strong> Keep an error log of why you chose each wrong answer.</li>
        <li><strong>Mix formats.</strong> Combine full mocks, domain drills and daily sets, and retake a mock only after a few weeks, so you practise reasoning rather than memorizing answers.</li>
        <li><strong>Book when you score 70% or more consistently</strong> on realistic, full-length mocks.</li>
      </ol>
      <div class="callout"><p><strong>Beware of "real exam dumps".</strong> Sites that claim to sell actual PMP questions break PMI's rules and can cost you your certification. Use original practice questions only.</p></div>
    </section>

    <section id="faq" class="faq">
      <p class="eyebrow">FAQ</p>
      <h2>Frequently asked questions</h2>
      <h3>Is there a free full-length PMP exam simulator?</h3>
      <p>Yes. The PMPORT PMP Exam Simulator has 1,260 original questions in seven full 180-question exams, with timed sections, case studies and an explanation for every answer. It is free, and you don't need an account.</p>
      <h3>Are free PMP practice questions good enough?</h3>
      <p>Good ones are. Check that the questions are scenario-based, explain every answer and reflect the July 2026 exam, with its People, Process and Business Environment domains and a large share of agile and hybrid content.</p>
      <h3>How many full mock exams should I take before the PMP?</h3>
      <p>At least three timed, full-length mock exams, with careful review after each one. Many successful candidates take four or five.</p>
      <h3>What should I do between full mock exams?</h3>
      <p>Review every wrong answer, study the weak domain, answer the daily questions and drill that domain in practice mode before your next full mock.</p>
    </section>

    <section class="card">
      <h2>Try a full free PMP exam now</h2>
      <p>No account, no payment. Take a full timed mock exam, or drill one domain in practice mode.</p>
      <div class="cta"><a class="button primary" routerLink="/pm-faciliter/pmp-exam-simulator">Start the PMPORT simulator</a><a class="button secondary" routerLink="/resources/pmp-study-guide-8-week-plan">Read the 8-week study plan</a></div>
    </section>

    <section id="sources" class="sources">
      <h2>Sources</h2>
      <ol>
        <li><a href="https://www.pmi.org/certifications/project-management-pmp" target="_blank" rel="noopener">PMI: PMP certification</a></li>
        <li><a href="https://www.pmi.org/certifications/project-management-pmp/new-exam" target="_blank" rel="noopener">PMI: What's new in the updated PMP exam</a></li>
      </ol>
      <p class="note">PMP®, PMI® and PMBOK® are registered marks of Project Management Institute, Inc. PMPORT is not affiliated with PMI. Exam details were checked on December 14, 2026.</p>
    </section>
  </article>`,
  styles:[PMP_GUIDE_STYLES]
})
export class FreePmpExamsComponent{}
