import { TechnicalConcept } from '../types';

export const technicalConcepts: TechnicalConcept[] = [
  {
    id: 'os-concurrency-processes',
    subject: 'Operating Systems',
    title: 'Processes, Threads & CPU Scheduling',
    summary: 'Core execution units in an OS, address spaces, context switching costs, and scheduling algorithms (Round Robin, FCFS, Priority).',
    keyPoints: [
      'A Process is a program in execution with its own isolated virtual address space (Text, Data, Heap, Stack).',
      'A Thread is the smallest unit of execution within a process; threads in the same process share Code, Data, and OS resources, but have private Stacks and Registers.',
      'Context Switch between processes incurs high overhead (cache invalidation, TLB flush, page table reload); thread context switches are lightweight.',
      'Preemptive vs Non-Preemptive scheduling: In preemptive (e.g., Round Robin, SRTF), OS can interrupt a running process.'
    ],
    codeSnippet: {
      language: 'c',
      code: `// Process creation with fork() in Linux/Unix
#include <stdio.h>
#include <unistd.h>
#include <sys/types.h>

int main() {
    pid_t pid = fork();
    if (pid < 0) {
        perror("Fork failed");
    } else if (pid == 0) {
        // Child process execution
        printf("Child Process: PID=%d, Parent PID=%d\\n", getpid(), getppid());
    } else {
        // Parent process execution
        printf("Parent Process: PID=%d, Child PID=%d\\n", getpid(), pid);
    }
    return 0;
}`
    },
    interviewQA: [
      {
        question: 'What are the 4 necessary conditions for a Deadlock to occur (Coffman Conditions)?',
        answer: '1. Mutual Exclusion: At least one resource must be held in a non-shareable mode.\n2. Hold and Wait: A process holds at least one resource and is waiting to acquire additional resources held by other processes.\n3. No Preemption: Resources cannot be forcibly taken from a process; they must be released voluntarily.\n4. Circular Wait: A closed chain of processes exists such that each process holds a resource needed by the next process in the chain.',
        importance: 'Crucial'
      },
      {
        question: 'Explain Virtual Memory and Paging.',
        answer: 'Virtual memory creates the illusion of a large, continuous memory space using secondary storage (swap/disk). Memory is partitioned into fixed-size blocks called Pages (logical) and Frames (physical). The Memory Management Unit (MMU) uses Page Tables to translate virtual addresses to physical addresses, supported by a high-speed cache called the Translation Lookaside Buffer (TLB). A Page Fault occurs when a referenced page is not in physical RAM.',
        importance: 'Very High'
      }
    ]
  },
  {
    id: 'dbms-acid-normalization',
    subject: 'DBMS & SQL',
    title: 'ACID Properties, Transactions & Normalization',
    summary: 'Database transaction guarantees, isolation levels, indexing mechanics (B+ Trees), and database schema normalization.',
    keyPoints: [
      'Atomicity: All operations in a transaction succeed, or the entire transaction rolls back ("All or Nothing").',
      'Consistency: Transactions bring the database from one valid state satisfying all schema constraints to another valid state.',
      'Isolation: Concurrent transactions execute without interfering with each other (Dirty Read, Non-repeatable Read, Phantom Read).',
      'Durability: Once a transaction commits, its modifications persist permanently, surviving system crashes via Write-Ahead Logging (WAL).',
      'Normalization removes data redundancy: 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive dependency), BCNF (every determinant is a candidate key).'
    ],
    codeSnippet: {
      language: 'sql',
      code: `-- Top 5 High-Yield SQL Interview Queries
-- 1. Find 2nd highest salary
SELECT MAX(salary) AS SecondHighestSalary 
FROM Employees 
WHERE salary < (SELECT MAX(salary) FROM Employees);

-- 2. Find N-th highest salary using DENSE_RANK()
SELECT employee_id, salary 
FROM (
  SELECT employee_id, salary, 
         DENSE_RANK() OVER (ORDER BY salary DESC) as rnk 
  FROM Employees
) sub 
WHERE rnk = 2;

-- 3. Find duplicate emails
SELECT email, COUNT(*) 
FROM Users 
GROUP BY email 
HAVING COUNT(*) > 1;`
    },
    interviewQA: [
      {
        question: 'Why are B+ Trees preferred over Binary Search Trees or Hash Tables for database indexing?',
        answer: '1. High Fan-out & Shallow Depth: B+ Trees have large branching factors, requiring only 3-4 disk I/O operations to search millions of records.\n2. Range Queries: In B+ Trees, all leaf nodes are linked sequentially in a doubly-linked list, making range scans (WHERE age BETWEEN 20 AND 30) extremely efficient, whereas Hash Tables only support O(1) point lookups.\n3. Cache Line Friendliness: Nodes fit neatly into operating system block/page sizes.',
        importance: 'Crucial'
      },
      {
        question: 'What is the difference between WHERE and HAVING clause in SQL?',
        answer: 'WHERE filters individual rows BEFORE aggregate functions are applied and grouping occurs; it cannot contain aggregate functions. HAVING filters groups AFTER the GROUP BY clause and aggregate calculations (SUM, AVG, COUNT) have been executed.',
        importance: 'Very High'
      }
    ]
  },
  {
    id: 'cn-osi-tcp-udp',
    subject: 'Computer Networks',
    title: 'OSI Model, TCP/IP, Three-Way Handshake & Protocols',
    summary: 'Layered network architectures, reliable transmission (TCP) vs fast datagrams (UDP), DNS lookup, and HTTP/HTTPS mechanics.',
    keyPoints: [
      'OSI 7 Layers: Physical -> Data Link -> Network (IP, Routers) -> Transport (TCP/UDP, Ports) -> Session -> Presentation (TLS/SSL) -> Application (HTTP, DNS, SSH).',
      'TCP is connection-oriented, reliable (guaranteed order, acknowledgments, retransmission), flow-controlled (sliding window), and congestion-controlled.',
      'UDP is connectionless, lightweight, unreliable, has no handshake overhead, ideal for real-time video streaming, gaming, and DNS queries.',
      'TCP 3-Way Handshake: Client sends SYN -> Server responds with SYN-ACK -> Client replies with ACK. Connection established!'
    ],
    codeSnippet: {
      language: 'text',
      code: `TCP 3-Way Handshake:
Client                   Server
  |                         |
  |-------- SYN(seq=x) ---->| (Server allocates buffer)
  |                         |
  |<-- SYN-ACK(seq=y,ack=x+1)|
  |                         |
  |---- ACK(ack=y+1) ------>| (Connection Established)
  |                         |
  |=== Full Duplex Data ===>|`
    },
    interviewQA: [
      {
        question: 'What happens behind the scenes when you type https://www.google.com in a web browser and press Enter?',
        answer: '1. DNS Resolution: Browser checks local cache, OS hosts file, router cache, and recursive resolver to resolve hostname to IP.\n2. TCP Handshake: Client initiates 3-way handshake (SYN, SYN-ACK, ACK) with server IP on port 443.\n3. TLS/SSL Handshake: Client and server exchange cipher suites, verify server certificate against CA, and establish symmetric session keys.\n4. HTTP Request: Browser sends GET / HTTP/1.1 or HTTP/2.\n5. Server Processing & Response: Web/App server processes request, queries DB, returns HTML document with 200 OK status code.\n6. Browser Rendering: Browser parses HTML into DOM tree, CSS into CSSOM, executes JS, constructs Render Tree, and repaints screen.',
        importance: 'Crucial'
      },
      {
        question: 'What is the difference between HTTP/1.1, HTTP/2, and HTTP/3?',
        answer: 'HTTP/1.1 uses persistent TCP connections but suffers from Head-of-Line (HoL) blocking at the application level. HTTP/2 introduced binary framing and multiplexing over a single TCP connection, but still suffered from TCP-level HoL blocking when packets dropped. HTTP/3 replaces TCP with QUIC over UDP, providing stream-independent multiplexing and zero round-trip connection resumption (0-RTT).',
        importance: 'Very High'
      }
    ]
  },
  {
    id: 'oops-principles',
    subject: 'OOPs Concepts',
    title: 'The 4 Pillars of OOP & SOLID Principles',
    summary: 'Encapsulation, Abstraction, Inheritance, Polymorphism, and clean software architecture via SOLID principles.',
    keyPoints: [
      'Encapsulation: Bundling data (state) and methods (behavior) within a single unit and restricting direct access using access modifiers (private, protected).',
      'Abstraction: Hiding internal implementation complexities and exposing only essential interfaces (interfaces, abstract classes).',
      'Inheritance: Mechanism where a child class acquires properties and behaviors of a parent class (IS-A relationship).',
      'Polymorphism: Compile-time (Method Overloading) vs Run-time (Method Overriding via virtual tables).',
      'SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.'
    ],
    codeSnippet: {
      language: 'java',
      code: `// Polymorphism & Dependency Inversion Example
interface PaymentProcessor {
    void processPayment(double amount);
}

class StripeProcessor implements PaymentProcessor {
    @Override
    public void processPayment(double amount) {
        System.out.println("Processing $" + amount + " via Stripe");
    }
}

class PayPalProcessor implements PaymentProcessor {
    @Override
    public void processPayment(double amount) {
        System.out.println("Processing $" + amount + " via PayPal");
    }
}

// High-level module depends on abstraction, NOT concrete classes
class CheckoutService {
    private final PaymentProcessor paymentProcessor;

    public CheckoutService(PaymentProcessor paymentProcessor) {
        this.paymentProcessor = paymentProcessor;
    }

    public void completeOrder(double total) {
        paymentProcessor.processPayment(total);
    }
}`
    },
    interviewQA: [
      {
        question: 'Explain the Liskov Substitution Principle (LSP) with an example.',
        answer: 'Liskov Substitution Principle states that objects of a superclass should be replaceable with objects of a subclass without affecting the correctness of the program. A classic violation is the Square-Rectangle problem: if class Square extends Rectangle and overrides setWidth() and setHeight() to keep sides equal, code expecting a Rectangle (where area = width * height regardless of order) will produce unexpected behavior when passed a Square.',
        importance: 'Very High'
      },
      {
        question: 'What is the difference between an Abstract Class and an Interface?',
        answer: 'An abstract class can have member variables, constructors, and concrete method implementations; a class can extend only ONE abstract class (single inheritance). An interface primarily defines a contract (though modern Java allows default/static methods); a class can implement MULTIPLE interfaces. Use abstract classes when sharing common state and identity; use interfaces to define polymorphic capabilities across unrelated classes.',
        importance: 'Very High'
      }
    ]
  },
  {
    id: 'system-design-fundamentals',
    subject: 'System Design',
    title: 'High-Level Architecture, Caching, Load Balancing & CAP',
    summary: 'Scalability fundamentals for SDE-1 & SDE-2 interviews: horizontal vs vertical scaling, CDN, redis caching patterns, CAP theorem.',
    keyPoints: [
      'Vertical Scaling (Scale Up): Adding CPU, RAM, or storage to a single server (hit hardware limits, single point of failure).',
      'Horizontal Scaling (Scale Out): Adding more commodity machines behind a Load Balancer (fault tolerant, highly available).',
      'Load Balancer algorithms: Round Robin, Weighted Round Robin, Least Connections, IP Hash.',
      'Caching Strategies: Cache-Aside (Lazy loading), Write-Through (write to cache and DB simultaneously), Write-Back (write to cache, flush to DB asynchronously).',
      'CAP Theorem: A distributed system can guarantee at most TWO out of Consistency, Availability, and Partition Tolerance (P is mandatory in networks).'
    ],
    codeSnippet: {
      language: 'text',
      code: `High-Level Scalable Architecture:
[Clients (Web/Mobile)]
         |
      [ CDN (Static Assets: Images/JS/CSS) ]
         |
  [ DNS / Anycast ]
         |
  [ Load Balancers (HAProxy / Nginx / AWS ALB) ]
         |
  +------+------+------+
  |             |      |
[API Server 1]  [API Server 2]  [API Server N]  (Stateless auto-scaling)
  |             |      |
  +------+------+------+
         |
     [ Redis / Memcached Cluster ] (Caching read-heavy keys)
         |
  +------+------+
  |             |
[DB Primary] -> [DB Read Replicas] (MySQL/PostgreSQL with async replication)`
    },
    interviewQA: [
      {
        question: 'How does Consistent Hashing work and why is it used in distributed caches?',
        answer: 'Traditional hashing (hash(key) % N) causes almost all keys to be remapped when a cache node is added or removed, causing massive cache stampedes. Consistent Hashing maps both servers and keys onto a circular hash ring (0 to 2^32 - 1). A key is stored on the first server node encountered moving clockwise. When a node is added or removed, only k/N keys need to be reallocated. Virtual nodes are used to balance traffic evenly across physical machines.',
        importance: 'Crucial'
      },
      {
        question: 'What is the difference between Strong Consistency and Eventual Consistency?',
        answer: 'Strong Consistency ensures that any read operation immediately returns the most recent write across all nodes (often via consensus like Paxos/Raft or 2-Phase Commit), sacrificing availability or latency during network partitions. Eventual Consistency guarantees that if no further updates are made, all replicas will eventually converge to the same value (used by DynamoDB, DNS, and social media feeds), prioritizing high availability and low latency.',
        importance: 'High'
      }
    ]
  }
];
