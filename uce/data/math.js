// Generated from mathnet_18_concepts.json; refresh with python3 scripts/generate-data.py
window.uceSiteData = window.uceSiteData || {};
window.uceSiteData.math = {
  "dataset": "ShadenA/MathNet",
  "model": "klpeng/llama-nemotron-uce",
  "model_revision": "9820be21802ba1d31dc4421ae3582686ff8e54cf",
  "binary_threshold": 0.91293,
  "activation_rule": "score > binary_threshold",
  "concepts": [
    {
      "id": 8123,
      "label": "Counting integer solutions to bounded sum equations",
      "active_problem_rows": 125,
      "active_solution_rows": 93,
      "examples": [
        {
          "problem_text": "Problem:\n\nHow many ways can you place $10$ identical balls in $3$ baskets of different colors if it is possible for a basket to be empty?"
        },
        {
          "problem_text": "Problem:\n\nHow many solutions does the equation $x+y+z=2016$ have, where $x$, $y$ and $z$ are integers with $x>1000$, $y>600$, and $z>400$?"
        },
        {
          "problem_text": "Problem:\nCompute the number of tuples $\\left(a_{0}, a_{1}, a_{2}, a_{3}, a_{4}, a_{5}\\right)$ of (not necessarily positive) integers such that $a_{i} \\leq i$ for all $0 \\leq i \\leq 5$ and\n$$\na_{0}+a_{1}+\\cdots+a_{5}=6\n$$"
        },
        {
          "problem_text": "Problem:\n\nIn how many ways can nine chips be selected from a bag that contains three red chips, three blue chips, three white chips, and three yellow chips? (Assume that the order of selection is irrelevant and that the chips are identical except for their color.)"
        },
        {
          "problem_text": "Problem:\nHow many ordered quadruples $(a, b, c, d)$ of positive odd integers are there that satisfy the equation $a + b + c + 2d = 15$?"
        },
        {
          "problem_text": "Problem:\n\nDetermine the number of 8-tuples of nonnegative integers $\\left(a_{1}, a_{2}, a_{3}, a_{4}, b_{1}, b_{2}, b_{3}, b_{4}\\right)$ satisfying $0 \\leq a_{k} \\leq k$, for each $k=1,2,3,4$, and\n$$\na_{1} + a_{2} + a_{3} + a_{4} + 2 b_{1} + 3 b_{2} + 4 b_{3} + 5 b_{4} = 19.\n$$"
        },
        {
          "problem_text": "Show that the number of positive integer solutions to\n$$\nx_1 + 2^3 x_2 + 3^3 x_3 + \\cdots + 10^3 x_{10} = 3025 \\quad (*)\n$$\nequals the number of non-negative integer solutions to the equation\n$$\ny_1 + 2^3 y_2 + 3^3 y_3 + \\cdots + 10^3 y_{10} = 0\n$$\nHence show that (*) has a unique solution in positive integers and find it."
        },
        {
          "problem_text": "Calculate the number of the arrangements of 5 girls $G_1$, $G_2$, $G_3$, $G_4$ and $G_5$ and 12 boys in a row satisfying the following conditions:\n1. The order of the girls from left to right is $G_1$, $G_2$, $G_3$, $G_4$ and $G_5$.\n2. There are at least 3 boys between $G_1$ and $G_2$.\n3. There are at least 1 boy and at most 4 boys between $G_4$ and $G_5$."
        },
        {
          "problem_text": "Problem:\n\nJohn needs to pay 2010 dollars for his dinner. He has an unlimited supply of 2, 5, and 10 dollar notes. In how many ways can he pay?"
        },
        {
          "problem_text": "Problem:\nLet $k$ and $n$ be positive integers and let\n$$\nS=\\left\\{\\left(a_{1}, \\ldots, a_{k}\\right) \\in \\mathbb{Z}^{k} \\mid 0 \\leq a_{k} \\leq \\cdots \\leq a_{1} \\leq n, a_{1}+\\cdots+a_{k}=k\\right\\}\n$$\nDetermine, with proof, the value of\n$$\n\\sum_{\\left(a_{1}, \\ldots, a_{k}\\right) \\in S}\\binom{n}{a_{1}}\\binom{a_{1}}{a_{2}} \\cdots\\binom{a_{k-1}}{a_{k}}\n$$\nin terms of $k$ and $n$, where the sum is over all $k$-tuples $\\left(a_{1}, \\ldots, a_{k}\\right)$ in $S$."
        }
      ]
    },
    {
      "id": 12423,
      "label": "Pigeonhole principle in mathematics",
      "active_problem_rows": 421,
      "active_solution_rows": 392,
      "examples": [
        {
          "problem_text": "Problem:\n\nShow that from any five integers, not necessarily distinct, one can always choose three of these integers whose sum is divisible by $3$."
        },
        {
          "problem_text": "Problem:\n\nThere are 25 people at a party and every pair of them is either friends or strangers. Prove that there are two people at the party who have the same number of friends."
        },
        {
          "problem_text": "Problem:\n\nMichael has $16$ white socks, $3$ blue socks, and $6$ red socks in a drawer. Ever the lazy college student, he has overslept and is late for his favorite team's season-opener. Because he is now in such a rush to get from Harvard to Foxborough, he randomly takes socks from the drawer (one at a time) until he has a pair of the same color. What is the largest number of socks he could possibly withdraw in this fashion?"
        },
        {
          "problem_text": "Given are 50 points in the plane, no three of them belonging to a same line. Each of these points is colored using one of four given colors. Prove that there is a color and at least 130 scalene triangles with vertices of that color."
        },
        {
          "problem_text": "One may perform the following two operations on a positive integer:\n(a) multiply it by any positive integer; or\n(b) delete zeros in its decimal representation.\nProve that for every positive integer $X$, one can perform a sequence of these operations that will transform $X$ to a one-digit number."
        },
        {
          "problem_text": "A class consists of 26 students, sitting in pairs. At the second term they decide to change positions in order every two students that sat together on the first term, they are not sitting together in the second. Find the largest possible value of $N$, such that no matter how the students sat in the two terms, there is a set $S$ of $N$ students, that they didn't sit together in any of the two terms."
        },
        {
          "problem_text": "Consider 1000 points inside a square with sidelength 16. Prove that there is an equilateral triangle with sidelength $2\\sqrt{3}$ that covers at least 16 of those points."
        },
        {
          "problem_text": "Problem:\nGiven 50 segments on a line show that you can always find either 8 segments which are disjoint or 8 segments with a common point."
        },
        {
          "problem_text": "There are $n$ ($n > 12$) students participating in a mathematics contest. The examination paper consists of 15 fill-in-the-blank questions. For each question, the score of a correct answer is 1 point, and no point will be awarded if the answer is wrong or left blank. After analyzing all the possible cases of score distributions of these $n$ students, one finds out that if the sum of total scores of any 12 students is not less than 36 points, then there are at least 3 students among these $n$ students who answer at least 3 identical questions correctly. Determine the smallest possible value of $n$. (Posed by Liu Shixiong)"
        },
        {
          "problem_text": "Let $n$ be an integer greater than $1$. In a school there are $n^2 - n + 2$ clubs and each club has exactly $n$ members. Each pair of clubs has exactly one member in common. Show that there is one student belonging to all of the clubs."
        }
      ]
    },
    {
      "id": 23890,
      "label": "Combinatorial tilings of grids and polyominoes",
      "active_problem_rows": 252,
      "active_solution_rows": 311,
      "examples": [
        {
          "problem_text": "Prove that there exists a polygon on a square grid that can be tiled with dominoes ($1 \\times 2$ or $2 \\times 1$ figures) in exactly 2020 ways."
        },
        {
          "problem_text": "Problem:\nA polyomino is a connected figure constructed by joining one or more unit squares edge-to-edge. Determine, with proof, the number of non-congruent polyominoes with no holes, perimeter $180$, and area $2024$."
        },
        {
          "problem_text": "Problem:\n\nAn omino is a 1-by-1 square or a 1-by-2 horizontal rectangle. An omino tiling of a region of the plane is a way of covering it (and only it) by ominoes. How many omino tilings are there of a 2-by-10 horizontal rectangle?"
        },
        {
          "problem_text": "Problem:\n\nHow many ways are there to cover a $3 \\times 8$ rectangle with 12 identical dominoes?"
        },
        {
          "problem_text": "Problem:\n\nAn $m \\times n$ rectangle is divided into $mn$ unit squares by lines parallel to its sides. A gnomon is the figure of three unit squares formed by deleting one unit square from a $2 \\times 2$ square. For what $m, n$ can we divide the rectangle into gnomons so that no two gnomons form a rectangle and no vertex is in four gnomons?\n\nAnswer None"
        },
        {
          "problem_text": "Problem:\nProve that for any two types of dominoes, there exists a rectangle that can be tiled by dominoes of either type."
        },
        {
          "problem_text": "Problem:\nFind the number of pentominoes (5-square polyominoes) that span a $3$-by-$3$ rectangle, where polyominoes that are flips or rotations of each other are considered the same polyomino."
        },
        {
          "problem_text": "Problem:\n\na. A $6 \\times 6$ board is tiled with $2 \\times 1$ dominos. Prove that we can always divide the board into two rectangles each of which is tiled separately (with no domino crossing the dividing line).\n\nb. Is this true for an $8 \\times 8$ board?"
        },
        {
          "problem_text": "Problem:\nA domino is a 1-by-2 or 2-by-1 rectangle. A domino tiling of a region of the plane is a way of covering it (and only it) completely by nonoverlapping dominoes. For instance, there is one domino tiling of a 2-by-1 rectangle and there are 2 tilings of a 2-by-2 rectangle (one consisting of two horizontal dominoes and one consisting of two vertical dominoes). How many domino tilings are there of a 2-by-10 rectangle?"
        },
        {
          "problem_text": "Problem:\n\nDefine a size-$n$ tromino to be the shape you get when you remove one quadrant from a $2n \\times 2n$ square. In the figure below, a size-1 tromino is on the left and a size-2 tromino is on the right.\n\n![](attached_image_1.png)\n\nWe say that a shape can be tiled with size-1 trominos if we can cover the entire area of the shape—and no excess area—with non-overlapping size-1 trominos. For example, a $2 \\times 3$ rectangle can be tiled with size-1 trominos as shown below, but a $3 \\times 3$ square cannot be tiled with size-1 trominos.\n\n![](attached_image_2.png)\n\na) Can a size-5 tromino be tiled by size-1 trominos?\n\nb) Can a size-2013 tromino be tiled by size-1 trominos?\n\nJustify your answers."
        }
      ]
    },
    {
      "id": 12915,
      "label": "Finding last digits using modular arithmetic",
      "active_problem_rows": 218,
      "active_solution_rows": 257,
      "examples": [
        {
          "problem_text": "The last digit of $2^{2015} + 5^{2015}$ is\n(A) 1   (B) 3   (C) 5   (D) 7   (E) 9"
        },
        {
          "problem_text": "Problem:\n\nFind the last two digits of $1032^{1032}$. Express your answer as a two-digit number."
        },
        {
          "problem_text": "Problem:\nWhat is the last digit of $2! + 4! + 6! + \\ldots + 2010! + 2012!$\n\n(a) 6\n(b) 7\n(c) 8\n(d) 9"
        },
        {
          "problem_text": "Determine the last (rightmost) three decimal digits of $n$ where:\n$$\nn = 1 \\times 3 \\times 5 \\times 7 \\times \\dots \\times 2019.\n$$"
        },
        {
          "problem_text": "A positive integer only contains the digits $0$, $3$ and $7$. Prove that this integer is not a perfect square."
        },
        {
          "problem_text": "Problem:\nWhat is the last digit of $1^{1} + 2^{2} + 3^{3} + \\cdots + 100^{100}$?"
        },
        {
          "problem_text": "a) Show that the last two digits of $1038^2$ are 4.\n\nb) Show that there are infinitely many perfect squares whose last three digits are 4.\n\nc) Prove that there is no perfect square whose last four digits are 4."
        },
        {
          "problem_text": "The last digit of $2011 \\times 2013 \\times 2015 - 2010 \\times 2012 \\times 2014$ is\n(A) 0\n(B) 1\n(C) 2\n(D) 4\n(E) 5"
        },
        {
          "problem_text": "Prove that $2^{2^{n+2}} + 4$ is a multiple of $10$ for any positive integer $n$. (Tamara Srnec)"
        },
        {
          "problem_text": "If $a_1, a_2, \\dots, a_{2017}$ are positive integers, show that the fraction\n$$\n\\frac{9^{2017} - 7 \\cdot 3^{2017} + 7}{9^{(a_1+a_2)(a_2+a_3)\\dots(a_{2016}+a_{2017})(a_{2017}+a_1)} - 1}\n$$\nis reducible."
        }
      ]
    },
    {
      "id": 11527,
      "label": "Number theory of sums of two squares",
      "active_problem_rows": 218,
      "active_solution_rows": 282,
      "examples": [
        {
          "problem_text": "A Gaussian integer is a complex number whose real and imaginary parts are both integers. Determine the largest positive integer $n$ for which there is a set of $n$ Gaussian integers such that the squares of their absolute values are consecutive positive integers. (Matko Ljulj)"
        },
        {
          "problem_text": "Problem:\nFind an infinite non-constant arithmetic progression of positive integers such that each term is neither a sum of two squares, nor a sum of two cubes (of positive integers)."
        },
        {
          "problem_text": "Let $n$ be an integer of the form $a^{2}+b^{2}$, where $a$ and $b$ are relatively prime integers and such that if $p$ is a prime, $p \\leq \\sqrt{n}$, then $p$ divides $a b$. Determine all such $n$.\n\nAnswer: $n=2,5,13$."
        },
        {
          "problem_text": "Problem:\nLet $x$, $y$, and $z$ be positive integers satisfying $x y = z^{2} + 1$. Prove that there are integers $a$, $b$, $c$, and $d$ such that $x = a^{2} + b^{2}$, $y = c^{2} + d^{2}$, and $z = a c + b d$."
        },
        {
          "problem_text": "Let $S = \\{n \\mid n-1, n, n+1$ all can be expressed as the sum of the squares of two positive integers\\}. Prove that, if $n \\in S$, then $n^2 \\in S$."
        },
        {
          "problem_text": "Problem:\n\nShow that $x^{2}+y^{2}=z^{5}+z$ has infinitely many relatively prime integer solutions."
        },
        {
          "problem_text": "Problem:\n\nLet $n$ be a positive integer which is divisible by $5$ and which can be written as the sum of two (not necessarily distinct) squares. Prove that $n$ can be written as the sum of two squares one of which is greater than or equal to four times the other."
        },
        {
          "problem_text": "For each prime number $p$, determine the number of residue classes modulo $p$ which can be represented as $a^2 + b^2$ modulo $p$, where $a$ and $b$ are arbitrary integers."
        },
        {
          "problem_text": "Show that no non-zero integers $a$, $b$, $x$, $y$ satisfy\n$$\n\\begin{cases} ax - by = 256 \\\\ ay + bx = 1 \\end{cases}\n$$"
        },
        {
          "problem_text": "Prove or disprove that there exist $2017$ consecutive positive integers that cannot be written as $a^2 + b^2$ where $a$ and $b$ are integers."
        }
      ]
    },
    {
      "id": 21256,
      "label": "Palindromes and reversal symmetry",
      "active_problem_rows": 76,
      "active_solution_rows": 67,
      "examples": [
        {
          "problem_text": "Problem:\nA palindrome is a positive integer which is unchanged if you reverse the order of its digits. For example, $23432$. If all palindromes are written in increasing order, what possible prime values can the difference between successive palindromes take?"
        },
        {
          "problem_text": "Problem:\nA palindrome is a positive integer that reads the same backwards as forwards, such as $82328$. What is the smallest $5$-digit palindrome that is a multiple of $99$?"
        },
        {
          "problem_text": "A *palindrome* is a word which is build using 2 letters and is equal to its reverse, for example: ABBA and ABABABABA are palindromes. Prove that any 2019-letter word (which uses 2 letters) is *build* by at most 808 palindromes."
        },
        {
          "problem_text": "Problem:\nA palindrome is a positive integer that reads the same forward and backward, like $2552$ or $1991$. Find a positive integer greater than $1$ that divides all four-digit palindromes."
        },
        {
          "problem_text": "Problem:\n\nDetermine the number of palindromes that are less than $1000$."
        },
        {
          "problem_text": "Problem:\nA random binary string of length $1000$ is chosen. Let $L$ be the expected length of its longest (contiguous) palindromic substring. Estimate $L$.\nAn estimate of $E$ will receive $\\left\\lfloor 20 \\min \\left(\\frac{E}{L}, \\frac{L}{E}\\right)^{10}\\right\\rfloor$ points."
        },
        {
          "problem_text": "A natural number is a palindrome when one obtains the same number when writing its digits in reverse order. For example, $481184$, $131$ and $2$ are palindromes.\nDetermine all pairs $(m, n)$ of positive integers such that $\\overbrace{111\\ldots1}^{m \\text{ ones}} \\times \\overbrace{111\\ldots1}^{n \\text{ ones}}$ is a palindrome."
        },
        {
          "problem_text": "Problem:\nFind, with proof, all positive integer palindromes whose square is also a palindrome."
        },
        {
          "problem_text": "Problem:\n\nLet $w = w_{1} w_{2} \\ldots w_{n}$ be a word. Define a substring of $w$ to be a word of the form $w_{i} w_{i+1} \\ldots w_{j-1} w_{j}$, for some pair of positive integers $1 \\leq i \\leq j \\leq n$. Show that $w$ has at most $n$ distinct palindromic substrings.\n\nFor example, aaaaa has 5 distinct palindromic substrings, and abcata has 5 ($a, b, c, t, ata$)."
        },
        {
          "problem_text": "A number is called a *palindrome* if reversing its digits results in the exact same number.\nGiven an integer $n > 1$, how many $n$-digit natural numbers are there such that when added to the number obtained by reversing the order of its digits, the result is a palindrome?"
        }
      ]
    },
    {
      "id": 8826,
      "label": "Functional equations and their solution proofs",
      "active_problem_rows": 715,
      "active_solution_rows": 1164,
      "examples": [
        {
          "problem_text": "Find all functions $f : \\mathbb{R} \\to \\mathbb{R}$ satisfying the equation\n$$\nf(x+y) + f(x)f(y) = (1+y)f(x) + (1+x)f(y) + f(xy), \\quad (1)\n$$\nfor all $x, y \\in \\mathbb{R}$."
        },
        {
          "problem_text": "Problem:\nFind all functions $f: \\mathbb{R} \\rightarrow \\mathbb{R}$ such that\n$$\nf(f(x) f(1-x))=f(x) \\quad \\text{ and } \\quad f(f(x))=1-f(x)\n$$\nfor all real $x$."
        },
        {
          "problem_text": "Problem:\nFind all real-valued functions $f$ defined on the set of all non-zero real numbers such that:\n(i) $f(1)=1$,\n(ii) $f\\left(\\frac{1}{x+y}\\right)=f\\left(\\frac{1}{x}\\right)+f\\left(\\frac{1}{y}\\right)$ for all non-zero $x, y, x+y$,\n(iii) $(x+y) f(x+y)=x y f(x) f(y)$ for all non-zero $x, y, x+y$."
        },
        {
          "problem_text": "Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$, such that\n$$ (x - 2)f(y) + f(y + 2f(x)) = f(x + yf(x)) $$\nfor all real $x$ and $y$."
        },
        {
          "problem_text": "Problem:\nLet $\\mathbb{Q}^{+}$ denote the set of positive rational numbers. Find, with proof, all functions $f: \\mathbb{Q}^{+} \\rightarrow \\mathbb{Q}^{+}$ such that, for all positive rational numbers $x$ and $y$, we have\n$$\nf(x)=f(x+y)+f\\left(x+x^{2} f(y)\\right)\n$$"
        },
        {
          "problem_text": "Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$, such that\n$$\nx + f(xf(y)) = f(y) + yf(x)\n$$\nfor all real $x$ and $y$."
        },
        {
          "problem_text": "求所有函數 $f: \\mathbb{R} \\to \\mathbb{R}$ 滿足\n$$\nf(xy + f(y)) f(x) = x^2 f(y) + f(xy)\n$$\n對於所有實數 $x, y$ 皆成立。\n\nFind all functions $f : \\mathbb{R} \\to \\mathbb{R}$ such that\n$$\nf(xy + f(y)) f(x) = x^2 f(y) + f(xy)\n$$\nholds for all real numbers $x, y$."
        },
        {
          "problem_text": "Determine all functions $f: \\mathbb{R} \\to \\mathbb{R}$ satisfying\n$$\nf(f(x)f(y) + f(y)f(z) + f(z)f(x)) = f(x) + f(y) + f(z)\n$$\nfor all real numbers $x, y, z$."
        },
        {
          "problem_text": "Problem:\nLet $\\mathbb{Q}$ be the set of rational numbers. Given a rational number $a \\neq 0$, find, with proof, all functions $f: \\mathbb{Q} \\rightarrow \\mathbb{Q}$ satisfying the equation\n$$\nf(f(x)+a y)=a f(y)+x\n$$\nfor all $x, y \\in \\mathbb{Q}$."
        },
        {
          "problem_text": "Determine all functions $f: \\mathbb{R} \\to \\mathbb{R}$ satisfying\n$$\n(x^2 + y^2)f(xy) = f(x)f(y)f(x^2 + y^2)\n$$\nfor all real numbers $x$ and $y$."
        }
      ]
    },
    {
      "id": 9908,
      "label": "Symmetric polynomials and Newton–Viète identities",
      "active_problem_rows": 714,
      "active_solution_rows": 663,
      "examples": [
        {
          "problem_text": "Problem:\nLet $r, s, t$ be the solutions to the equation $x^{3}+a x^{2}+b x+c=0$. What is the value of $(r s)^{2}+(s t)^{2}+(r t)^{2}$ in terms of $a, b$, and $c$?"
        },
        {
          "problem_text": "Problem:\nLet $r_{1}, r_{2}, \\ldots, r_{7}$ be the distinct complex roots of the polynomial $P(x)=x^{7}-7$. Let\n$$\nK=\\prod_{1 \\leq i<j \\leq 7}\\left(r_{i}+r_{j}\\right)\n$$\nthat is, the product of all numbers of the form $r_{i}+r_{j}$, where $i$ and $j$ are integers for which $1 \\leq i<j \\leq 7$. Determine the value of $K^{2}$."
        },
        {
          "problem_text": "Let $n$ be a natural number with $n \\ge 2$. For any real numbers $a_1, a_2, \\dots, a_n$, we denote $S_0 = 1$ and define $S_k$ by\n$$\nS_k = \\sum_{1 \\le i_1 < i_2 < \\dots < i_k \\le n} a_{i_1} a_{i_2} \\dots a_{i_k},\n$$\nthat is, the sum of all products of any $k$ numbers chosen among $a_1, a_2, \\dots, a_n$, $k \\in \\{1, 2, \\dots, n\\}$.\nFind the number of all $n$-tuples $(a_1, a_2, \\dots, a_n)$ for which the following relation holds:\n$$\n(S_n - S_{n-2} + S_{n-4} - \\dots)^2 + (S_{n-1} - S_{n-3} + S_{n-5} - \\dots)^2 = 2^n S_n.\n$$"
        },
        {
          "problem_text": "Problem:\nLet $a$, $b$, $c$ be nonzero real numbers such that $a+b+c=0$ and $a^{3}+b^{3}+c^{3}=a^{5}+b^{5}+c^{5}$. Find the value of $a^{2}+b^{2}+c^{2}$."
        },
        {
          "problem_text": "Let $x_{1}, x_{2}, \\ldots, x_{n}$ be positive real numbers, and let\n$$\nS = x_{1} + x_{2} + \\cdots + x_{n} .\n$$\nProve that\n$$\n\\left(1 + x_{1}\\right)\\left(1 + x_{2}\\right) \\cdots \\left(1 + x_{n}\\right) \\leq 1 + S + \\frac{S^{2}}{2!} + \\frac{S^{3}}{3!} + \\cdots + \\frac{S^{n}}{n!} .\n$$"
        },
        {
          "problem_text": "We call the three variable polynomial $P$ cyclic if $P(x, y, z) = P(y, z, x)$. Prove that cyclic three variable polynomials $P_1$, $P_2$, $P_3$ and $P_4$ exist such that for each cyclic three variable polynomial $P$, there exists a four variable polynomial $Q$ such that\n$$\nP(x, y, z) = Q(P_1(x, y, z), P_2(x, y, z), P_3(x, y, z), P_4(x, y, z)).\n$$"
        },
        {
          "problem_text": "If $x_1$, $x_2$ and $x_3$ are the roots of $x^3 - a x^2 + b x - c = 0$, prove that\n$$\n(x_1 - x_2)^2 + (x_2 - x_3)^2 + (x_3 - x_1)^2 = 2a^2 - 6b.\n$$"
        },
        {
          "problem_text": "Problem:\nIf $a, b, c, d, e, f$ are real numbers such that $a+b+c+d+e+f=0$ and $a^{3}+b^{3}+c^{3}+d^{3}+e^{3}+f^{3}=0$, prove that $(a+c)(a+d)(a+e)(a+f)=(b+c)(b+d)(b+e)(b+f)$."
        },
        {
          "problem_text": "Let $a$, $b$, $c$ be distinct positive real numbers such that $abc = 1$. Prove that\n$$\n\\sum_{\\text{cyclic}} \\frac{a^6}{(a-b)(a-c)} > 15.\n$$"
        },
        {
          "problem_text": "Given real numbers $x, y, z$, with\n$$\nx + y + z = xy + yz + zx = -1.\n$$\nProve that $(xy - z^2)(yz - x^2)(zx - y^2) = xyz - 1$."
        }
      ]
    },
    {
      "id": 10062,
      "label": "Polynomial irreducibility and modular tests",
      "active_problem_rows": 44,
      "active_solution_rows": 87,
      "examples": [
        {
          "problem_text": "For any integer $k \\in \\mathbb{Z}$, we define the polynomial $F_k = X^4 + 2(1 - k)X^2 + (1 + k)^2$. Find all integers $k \\in \\mathbb{Z}$, such that $F_k$ is irreducible over $\\mathbb{Z}$ but is reducible over $\\mathbb{Z}_p$, for any prime $p$."
        },
        {
          "problem_text": "Let $f(X) = a_{n} X^{n} + a_{n-1} X^{n-1} + \\cdots + a_{1} X + p$ be a polynomial of integer coefficients where $p$ is a prime number. Assume that\n$$\np > \\sum_{i=1}^{n} \\left| a_{i} \\right| .\n$$\n\nProve that $f(X)$ is irreducible."
        },
        {
          "problem_text": "Let $f$ be a primitive polynomial with integral coefficients (their highest common factor is $1$) such that $f$ is irreducible in $\\mathbb{Q}[X]$, and $f(X^2)$ is reducible in $\\mathbb{Q}[X]$. Show that $f = \\pm(u^2 - Xv^2)$ for some polynomials $u$ and $v$ with integral coefficients.\n\nFor instance, if $a$ and $b$ are coprime integers and $a$ is odd, then $f = a^4 X^2 + 4b^4$ is a primitive polynomial in $\\mathbb{Z}[X]$, irreducible in $\\mathbb{R}[X] \\supset \\mathbb{Q}[X]$, $f(X^2) = a^4 X^4 + 4b^4 = (a^2 X^2 - 2abX + 2b^2)(a^2 X^2 + 2abX + 2b^2)$ is reducible in $\\mathbb{Z}[X] \\subset \\mathbb{Q}[X]$, and $f = (a^2 X + 2b^2)^2 - X \\cdot (2ab)^2$."
        },
        {
          "problem_text": "For any positive integer $n$, determine (with proof) if the polynomial\n$$\nf(x) = (x^2 + x)^{2n} + 1\n$$\ncan be factored into a product of two non-constant polynomials with integer coefficients."
        },
        {
          "problem_text": "Show that the $n$th root of a rational (for $n$ a positive integer) cannot be a root of the polynomial $x^5 - x^4 - 4x^3 + 4x^2 + 2$."
        },
        {
          "problem_text": "Let $P(x)$ be a unitary polynomial with integer coefficients and $Q(x) = P(x^{2^{2010}})$. If $|P(0)| = 2010$ then prove that $Q(x)$ is irreducible over $\\mathbb{Z}$."
        },
        {
          "problem_text": "Let $\\mathbb{Z}[x]$ be the set of polynomials with integer coefficients. Let $q$ be a prime number. A polynomial $P \\in \\mathbb{Z}[x]$ is called **q-reducible** if there exists $f_q, g_q \\in \\mathbb{Z}[x]$ such that $f_q, g_q$ have at least one non-constant coefficient which is not divisible by $q$, and all the coefficients of polynomial $Q(x) = P(x) - f_q(x)g_q(x)$ are divisible by $q$.\n\na. Prove that there exists infinitely many prime numbers $q$ such that the following polynomial is $q$-reducible\n$$\nP(x) = x^4 - 2x^3 + 3x^2 - 2x - 5\n$$\n\nb. Does there exist a polynomial $P \\in \\mathbb{Z}[x]$ which is $q$-reducible for every prime number $q$ but is irreducible over $\\mathbb{Z}[x]$?"
        },
        {
          "problem_text": "Let $n$ be a positive integer. Prove that the polynomial\n$$(X^3 + X + 1)^n + 5X^2 + 30X + 5$$\nis irreducible in $\\mathbb{Z}[X]$."
        },
        {
          "problem_text": "Does there exist a polynomial $f(x)$ with integer coefficients of degree four such that for any integer $k$, the polynomial $f(x) + k$ is either irreducible or has a rational root?"
        },
        {
          "problem_text": "Given an odd prime $p$, determine all polynomials $f$ and $g$ with integral coefficients satisfying the condition $f(g(X)) = \\sum_{k=0}^{p-1} X^k$."
        }
      ]
    },
    {
      "id": 6351,
      "label": "Geometry problems about tangent and inscribed circles",
      "active_problem_rows": 2080,
      "active_solution_rows": 1978,
      "examples": [
        {
          "problem_text": "Problem:\n\nCírculos tangentes - Os vértices de um triângulo cujos lados medem $3$, $4$ e $5~\\mathrm{cm}$, são centros de três círculos que são dois a dois tangentes exteriormente. Qual é a soma das áreas desses três círculos?"
        },
        {
          "problem_text": "Problem:\n\nThe incircle $\\omega$ of equilateral triangle $ABC$ has radius $1$. Three smaller circles are inscribed tangent to $\\omega$ and the sides of $ABC$, as shown. Three smaller circles are then inscribed tangent to the previous circles and to each of two sides of $ABC$. This process is repeated an infinite number of times. What is the total length of the circumferences of all the circles?\n\n![](attached_image_1.png)"
        },
        {
          "problem_text": "Problem:\n\nIn the figure below, the incircle of the isosceles triangle has radius $3$. The smaller circle is tangent to the incircle and the two congruent sides of the triangle. If the smaller circle has radius $2$, find the length of the base of the triangle.\n\n![](attached_image_1.png)"
        },
        {
          "problem_text": "Find all right-angled triangles with integral lengths of sides in which one can inscribe two congruent circles which satisfy the following conditions:\n* Their radius is a prime number.\n* The circles touch externally.\n* Both of the circles are tangent to the hypotenuse and each of them is tangent to a different leg of a triangle."
        },
        {
          "problem_text": "Let $ABCD$ be a convex quadrilateral. Prove that the incircles of the triangles $ABC$, $BCD$, $CDA$ and $DAB$ have a point in common if, and only if, $ABCD$ is a rhombus."
        },
        {
          "problem_text": "Problem:\n\nCircles $\\omega_{a}, \\omega_{b}, \\omega_{c}$ have centers $A, B, C$, respectively and are pairwise externally tangent at points $D, E, F$ (with $D \\in BC, E \\in CA, F \\in AB$). Lines $BE$ and $CF$ meet at $T$. Given that $\\omega_{a}$ has radius $341$, there exists a line $\\ell$ tangent to all three circles, and there exists a circle of radius $49$ tangent to all three circles, compute the distance from $T$ to $\\ell$."
        },
        {
          "problem_text": "$O$ is the center and $r$ is the radius of the incircle of a tangential quadrilateral $ABCD$. Let $P$ be the point of intersection of the lines $AB$ and $CD$, $Q$ be the point of intersection of the lines $AD$ and $BC$, and $E$ be the point of intersection of the diagonals $AC$ and $BD$. Show that $|OE| \\cdot d = r^2$ where $d$ is the distance from the point $O$ to the line $PQ$."
        },
        {
          "problem_text": "Problem:\nTwo tangent circles with centers $O_{1}$ and $O_{2}$ are inscribed in a given angle. Prove that if a third circle with center on the segment $O_{1} O_{2}$ is inscribed in the angle and passes through one of the points $O_{1}$ and $O_{2}$ then it passes through the other one too."
        },
        {
          "problem_text": "Problem:\nTwo circles of radius $12$ have their centers on each other. As shown in the figure, $A$ is the center of the left circle, and $AB$ is a diameter of the right circle. A smaller circle is constructed tangent to $AB$ and the two given circles, internally to the right circle and externally to the left circle, as shown. Find the radius of the smaller circle.\n\n![](attached_image_1.png)"
        },
        {
          "problem_text": "Let $ABC$ be a triangle with $AB < AC < BC$, incentre $I$ and incircle $\\omega$. Let $X$ be the point in the interior of side $BC$ such that the line through $X$ parallel to $AC$ is tangent to $\\omega$. Similarly, let $Y$ be the point in the interior of side $BC$ such that the line through $Y$ parallel to $AB$ is tangent to $\\omega$. Let $AI$ intersect the circumcircle of triangle $ABC$ again at $P \\neq A$. Let $K$ and $L$ be the midpoints of $AB$ and $AC$, respectively.\nProve that $\\angle KIL + \\angle YPX = 180^{\\circ}$.\n(Poland)"
        }
      ]
    },
    {
      "id": 12125,
      "label": "Tetrahedron and its geometry",
      "active_problem_rows": 156,
      "active_solution_rows": 109,
      "examples": [
        {
          "problem_text": "Problem:\n\nGiven a regular tetrahedron $ABCD$, prove that it is contained in the three spheres on diameters $AB$, $BC$ and $AD$. Is this true for any tetrahedron?"
        },
        {
          "problem_text": "Problem:\nA regular tetrahedron has volume $8$. What is the volume of the set of all the points in the space (not necessarily inside the tetrahedron) that are closer to the center of the tetrahedron than any of the four vertices?"
        },
        {
          "problem_text": "A tetrahedron is given, having one edge of length $3$ and all other edges of length $2$. Find the volume of that tetrahedron. (Stipe Vidak)"
        },
        {
          "problem_text": "Problem:\n\nLet $ABCD$ be a regular tetrahedron with side length $2$. The plane parallel to edges $AB$ and $CD$ and lying halfway between them cuts $ABCD$ into two pieces. Find the surface area of one of these pieces."
        },
        {
          "problem_text": "Problem:\n\nLet $Q$ be a unit cube. We say a tetrahedron is \"good\" if all its edges are equal and all its vertices lie on the boundary of $Q$. Find all possible volumes of \"good\" tetrahedra."
        },
        {
          "problem_text": "Problem:\n\nLet $ABCD$ be a tetrahedron such that its circumscribed sphere of radius $R$ and its inscribed sphere of radius $r$ are concentric. Given that $AB = AC = 1 \\leq BC$ and $R = 4r$, find $BC^2$."
        },
        {
          "problem_text": "In a regular tetrahedron $ABCD$ consider planes that are parallel to its faces such that each edge is divided into 6 equal segments. These planes determine, on the edges of the tetrahedron, on its faces and in its interior a set consisting of 80 points of intersection. Denote this set by $V$.\nFind the maximum number of elements of a subset $W$ of the set $V \\cup \\{A, B, C, D\\}$, having the property: any three points of $W$ are not collinear and the plane generated by them is neither parallel with any of the faces of the tetrahedron $ABCD$, nor contains one of his faces.\nMihai Monea"
        },
        {
          "problem_text": "Consider a tetrahedron bounded by four right-angled triangles. It is known that three of its edges have the same length $s$. Compute its volume."
        },
        {
          "problem_text": "Problem:\n\nA paper equilateral triangle of side length $2$ on a table has vertices labeled $A$, $B$, $C$. Let $M$ be the point on the sheet of paper halfway between $A$ and $C$. Over time, point $M$ is lifted upwards, folding the triangle along segment $BM$, while $A$, $B$, and $C$ remain on the table. This continues until $A$ and $C$ touch. Find the maximum volume of tetrahedron $ABCM$ at any time during this process."
        },
        {
          "problem_text": "Each face of a tetrahedron is a triangle with sides $a$, $b$, $c$ and the tetrahedron has circumradius $1$. Find $a^2 + b^2 + c^2$."
        }
      ]
    },
    {
      "id": 19590,
      "label": "Projective geometry, especially classical incidence theorems",
      "active_problem_rows": 176,
      "active_solution_rows": 228,
      "examples": [
        {
          "problem_text": "Given six points on a circle, $A$, $a$, $B$, $b$, $C$, $c$, show that the Pascal lines of the hexagrams $AaBbCc$, $AbBcCa$, $AcBaCb$ are concurrent.\n\n![](attached_image_1.png)"
        },
        {
          "problem_text": "Let $\\ell$ be a line, and let $\\gamma$ and $\\gamma'$ be two circles. The line $\\ell$ meets $\\gamma$ at points $A$ and $B$, and $\\gamma'$ at points $A'$ and $B'$. The tangents to $\\gamma$ at $A$ and $B$ meet at point $C$, and the tangents to $\\gamma'$ at $A'$ and $B'$ meet at point $C'$. The lines $\\ell$ and $CC'$ meet at point $P$. Let $\\lambda$ be a variable line through $P$ and let $X$ be one of the points where $\\lambda$ meets $\\gamma$, and $X'$ be one of the points where $\\lambda$ meets $\\gamma'$. Prove that the point of intersection of the lines $CX$ and $C'X'$ lies on a fixed circle."
        },
        {
          "problem_text": "The incircle of a triangle $ABC$ touches the sides $BC$, $CA$, $AB$ at points $D$, $E$, $F$, respectively. Let $X$ be a point on the incircle, different from the points $D$, $E$, $F$. The lines $XD$ and $EF$, $XE$ and $FD$, $XF$ and $DE$ meet at points $J$, $K$, $L$, respectively. Let further $M$, $N$, $P$ be points on the sides $BC$, $CA$, $AB$, respectively, such that the lines $AM$, $BN$, $CP$ be concurrent. Prove that the lines $JM$, $KN$ and $LP$ are concurrent."
        },
        {
          "problem_text": "Problem:\nLet $ABC$ be a triangle with $AB = 6$, $AC = 7$, $BC = 8$. Let $I$ be the incenter of $ABC$. Points $Z$ and $Y$ lie on the interior of segments $AB$ and $AC$ respectively such that $YZ$ is tangent to the incircle. Given point $P$ such that\n$$\n\\angle ZPC = \\angle YPB = 90^\\circ\n$$\nfind the length of $IP$."
        },
        {
          "problem_text": "Problem:\n\nLet $ABC$ be an acute, scalene triangle with circumcenter $O$ and symmedian point $K$. Let $X$ be the point on the circumcircle of triangle $BOC$ such that $\\angle AXO = 90^{\\circ}$. Assume that $X \\neq K$. The hyperbola passing through $B, C, O, K$, and $X$ intersects the circumcircle of triangle $ABC$ at points $U$ and $V$, distinct from $B$ and $C$. Prove that $UV$ is the perpendicular bisector of $AX$.\n\nThe symmedian point of triangle $ABC$ is the intersection of the reflections of $B$-median and $C$-median across the angle bisectors of $\\angle ABC$ and $\\angle ACB$, respectively.\n\n![](attached_image_1.png)"
        },
        {
          "problem_text": "Let $ABC$ be a triangle. A circle through $B$ and $C$ crosses the sides $AB$ and $AC$ at $P$ and $Q$, respectively. Points $X$ and $Y$ on segments $BQ$ and $CP$, respectively, satisfy $\\angle ABY = \\angle AXP$ and $\\angle ACX = \\angle AYQ$. Prove that $XY$ and $BC$ are parallel.\nAndrei Chiriță\n\n![](attached_image_1.png)"
        },
        {
          "problem_text": "Given a line $\\ell$ and four points $P$, $Q$, $R$ and $S$ (in that order) on the line, describe a straight edge (unmarked ruler) and compass construction producing a square $ABCD$ such that $P$ lies on the line $AD$, $Q$ on the line $BC$, $R$ on the line $AB$ and $S$ on the line $CD$."
        },
        {
          "problem_text": "In triangle $ABC$, the circle $\\Gamma$ is tangent to the side $BC$ at $X$, and to the side $AC$ at $Y$. For an arbitrary point $P$ on the side $[AB]$, the second intersection of $XP$ with $\\Gamma$ is $K$ and the second intersection of $YP$ with $\\Gamma$ is $L$, the second intersection of $AK$ with $\\Gamma$ is $R$ and the second intersection of $BL$ with $\\Gamma$ is $S$. Show that the lines $XR$ and $YS$ intersect on $AB$."
        },
        {
          "problem_text": "Problem:\n\nLet $ABCD$ be a convex quadrilateral. Assume that the incircle of triangle $ABD$ is tangent to $\\overline{AB}$, $\\overline{AD}$, $\\overline{BD}$ at points $W$, $Z$, $K$. Also assume that the incircle of triangle $CBD$ is tangent to $\\overline{CB}$, $\\overline{CD}$, $\\overline{BD}$ at points $X$, $Y$, $K$. Prove that quadrilateral $WXYZ$ is cyclic."
        },
        {
          "problem_text": "Given an acute, scalene triangle $ABC$ with circumcircle $(O)$ and orthocenter $H$. Let $M$, $N$ and $P$ be the midpoints of $BC$, $CA$ and $AB$ and $D$, $E$ and $F$ be the feet of the altitudes from $A$, $B$ and $C$ of triangle $ABC$. Let $K$ be the reflection of $H$ through $BC$. Two lines $DE$, $MP$ intersect at $X$ and two lines $DF$, $MN$ intersect at $Y$.\n\na) Line $XY$ intersects the minor arc $BC$ of $(O)$ at $Z$. Prove that $K$, $Z$, $E$ and $F$ are concyclic.\n\nb) Lines $KE$, $KF$ meet $(O)$ at $S$, $T$. Prove that $BS$, $CT$ and $XY$ are concurrent."
        }
      ]
    },
    {
      "id": 2969,
      "label": "Expected value (mathematical expectation)",
      "active_problem_rows": 90,
      "active_solution_rows": 118,
      "examples": [
        {
          "problem_text": "Problem:\na) Find the expected number of flips to get two heads in a row.\nb) Find the expected number of flips to get heads followed by tails."
        },
        {
          "problem_text": "Problem:\n\nMark has a cursed six-sided die that never rolls the same number twice in a row, and all other outcomes are equally likely. Compute the expected number of rolls it takes for Mark to roll every number at least once."
        },
        {
          "problem_text": "Problem:\n\nSix standard fair six-sided dice are rolled and arranged in a row at random. Compute the expected number of dice showing the same number as the sixth die in the row."
        },
        {
          "problem_text": "Problem:\n\nDiana is playing a card game against a computer. She starts with a deck consisting of a single card labeled $0.9$. Each turn, Diana draws a random card from her deck, while the computer generates a card with a random real number drawn uniformly from the interval $[0,1]$. If the number on Diana's card is larger, she keeps her current card and also adds the computer's card to her deck. Otherwise, the computer takes Diana's card. After $k$ turns, Diana's deck is empty. Compute the expected value of $k$."
        },
        {
          "problem_text": "Problem:\n\nJoe B. is frustrated with chess. He breaks the board, leaving a $4 \\times 4$ board, and throws 3 black knights and 3 white kings at the board. Miraculously, they all land in distinct squares! What is the expected number of checks in the resulting position? (Note that a knight can administer multiple checks and a king can be checked by multiple knights.)"
        },
        {
          "problem_text": "Problem:\n\nLet $A$ and $B$ be diagonally opposite vertices of a cube. An ant is crawling on a cube starting from $A$, and each second it moves at random to one of the three vertices adjacent to its current one. Find the expected number of steps for the ant to get to vertex $B$."
        },
        {
          "problem_text": "Problem:\n\nIn general, if there are $d$ doors in every room (but still only 1 correct door) and $r$ rooms, the last of which leads into Bowser's level, what is the expected number of doors through which Mario will pass before he reaches Bowser's level?"
        },
        {
          "problem_text": "Problem:\nYou are repeatedly flipping a fair coin. What is the expected number of flips until the first time that your previous $2012$ flips are 'HTHT...HT'?"
        },
        {
          "problem_text": "Problem:\n\nGary plays the following game with a fair $n$-sided die whose faces are labeled with the positive integers between $1$ and $n$, inclusive: if $n=1$, he stops; otherwise he rolls the die, and starts over with a $k$-sided die, where $k$ is the number his $n$-sided die lands on. (In particular, if he gets $k=1$, he will stop rolling the die.) If he starts out with a $6$-sided die, what is the expected number of rolls he makes?"
        },
        {
          "problem_text": "Problem:\n\nA set of 6 distinct lattice points is chosen uniformly at random from the set $\\{1,2,3,4,5,6\\}^2$. Let $A$ be the expected area of the convex hull of these 6 points. Estimate $N=\\left\\lfloor 10^4 A\\right\\rfloor$.\n\nAn estimate of $E$ will receive $\\max \\left(0,\\left\\lfloor 20-20\\left(\\frac{|E-N|}{10^4}\\right)^{1 / 3}\\right\\rfloor\\right)$ points.\n\nProposed by: Milan Haiman"
        }
      ]
    },
    {
      "id": 14595,
      "label": "Conditional probability and information-dependent probability puzzles",
      "active_problem_rows": 58,
      "active_solution_rows": 64,
      "examples": [
        {
          "problem_text": "Problem:\n\nIn a game show, Bob is faced with 7 doors, 2 of which hide prizes. After he chooses a door, the host opens three other doors, of which one is hiding a prize. Bob chooses to switch to another door. What is the probability that his new door is hiding a prize?"
        },
        {
          "problem_text": "Problem:\n\nGeorge has two coins, one of which is fair and the other of which always comes up heads. Jacob takes one of them at random and flips it twice. Given that it came up heads both times, what is the probability that it is the coin that always comes up heads?"
        },
        {
          "problem_text": "Problem:\nYou are somewhere on a ladder with 5 rungs. You have a fair coin and an envelope that contains either a double-headed coin or a double-tailed coin, each with probability $1/2$. Every minute you flip a coin. If it lands heads you go up a rung, if it lands tails you go down a rung. If you move up from the top rung you win, if you move down from the bottom rung you lose. You can open the envelope at any time, but if you do then you must immediately flip that coin once, after which you can use it or the fair coin whenever you want. What is the best strategy (i.e. on what rung(s) should you open the envelope)?"
        },
        {
          "problem_text": "Problem:\n\nThere are three prisoners in a prison. A warden has 2 red and 3 green hats and he has decided to play the following game: He puts the prisoners in a row one behind the other and on the head of each prisoner he puts a hat. The first prisoner in the row can't see any of the hats, the second prisoner can see only the hat on the head of the first one, and the third prisoner can see the hats of the first two prisoners. If some of the prisoners tells the color of his own hat, he is free; but if he is wrong, the warden will kill him. If a prisoner remains silent for sufficiently long, he is returned to his cell. Of course, each of them would like to be rescued from the prison, but if he isn't sure about the color of his hat, he won't guess.\n\nAfter noticing that second and third prisoner are silent for a long time, first prisoner (the one who doesn't see any hat) has concluded the color of his hat and told that to the warden. What is the color of the hat of the first prisoner? Explain your answer! (All prisoners know that there are 2 red and 3 green hats in total and all of them are good at mathematics.)"
        },
        {
          "problem_text": "Problem:\n\nTanks has a pile of 5 blue cards and 5 red cards. Every morning, he takes a card and throws it down a well. What is the probability that the first card he throws down and the last card he throws down are the same color?"
        },
        {
          "problem_text": "Problem:\n\nIn a game, there are three indistinguishable boxes; one box contains two red balls, one contains two blue balls, and the last contains one ball of each color. To play, Raj first predicts whether he will draw two balls of the same color or two of different colors. Then, he picks a box, draws a ball at random, looks at the color, and replaces the ball in the same box. Finally, he repeats this; however, the boxes are not shuffled between draws, so he can determine whether he wants to draw again from the same box. Raj wins if he predicts correctly; if he plays optimally, what is the probability that he will win?"
        },
        {
          "problem_text": "Problem:\nA box contains three balls, each of a different color. Every minute, Randall randomly draws a ball from the box, notes its color, and then returns it to the box. Consider the following two conditions:\n(1) Some ball has been drawn at least three times (not necessarily consecutively).\n(2) Every ball has been drawn at least once.\nWhat is the probability that condition (1) is met before condition (2)?"
        },
        {
          "problem_text": "Problem:\n\nDavid, Delong, and Justin each showed up to a problem writing session at a random time during the session. If David arrived before Delong, what is the probability that he also arrived before Justin?"
        },
        {
          "problem_text": "Problem:\n\nI have five different pairs of socks. Every day for five days, I pick two socks at random without replacement to wear for the day. Find the probability that I wear matching socks on both the third day and the fifth day."
        },
        {
          "problem_text": "Problem:\n\nJerry has ten distinguishable coins, each of which currently has heads facing up. He chooses one coin and flips it over, so it now has tails facing up. Then he picks another coin (possibly the same one as before) and flips it over. How many configurations of heads and tails are possible after these two flips?"
        }
      ]
    },
    {
      "id": 12637,
      "label": "Geometric probability for random points, lines, and segments",
      "active_problem_rows": 132,
      "active_solution_rows": 84,
      "examples": [
        {
          "problem_text": "Problem:\nA circle is randomly chosen in a circle of radius $1$ in the sense that a point is randomly chosen for its center, then a radius is chosen at random so that the new circle is contained in the original circle. What is the probability that the new circle contains the center of the original circle?"
        },
        {
          "problem_text": "Problem:\nA point $(x, y)$ is selected uniformly at random from the unit square $S=\\{(x, y) \\mid 0 \\leq x \\leq 1, 0 \\leq y \\leq 1\\}$. If the probability that $(3x+2y, x+4y)$ is in $S$ is $\\frac{a}{b}$, where $a, b$ are relatively prime positive integers, compute $100a+b$."
        },
        {
          "problem_text": "Problem:\nA point is chosen randomly with uniform distribution in the interior of a circle of radius $1$. What is its expected distance from the center of the circle?"
        },
        {
          "problem_text": "Problem:\n\nFour points, $A$, $B$, $C$, and $D$, are chosen randomly on the circumference of a circle with independent uniform probability. What is the expected number of sides of triangle $A B C$ for which the projection of $D$ onto the line containing the side lies between the two vertices?"
        },
        {
          "problem_text": "Problem:\n\nA dart is thrown at a square dartboard of side length $2$ so that it hits completely randomly. What is the probability that it hits closer to the center than any corner, but within a distance $1$ of a corner?"
        },
        {
          "problem_text": "Problem:\n\nTwo random points are chosen on a segment and the segment is divided at each of these two points. Of the three segments obtained, find the probability that the largest segment is more than three times longer than the smallest segment."
        },
        {
          "problem_text": "Problem:\n\nA circle is inscribed in a square dartboard. If a dart is thrown at the dartboard and hits the dartboard in a random location, with all locations having the same probability of being hit, what is the probability that it lands within the circle?"
        },
        {
          "problem_text": "Problem:\n\nThree points are chosen inside a unit cube uniformly and independently at random. What is the probability that there exists a cube with side length $\\frac{1}{2}$ and edges parallel to those of the unit cube that contains all three points?"
        },
        {
          "problem_text": "Problem:\n\nIn three-dimensional space, let $S$ be the region of points $(x, y, z)$ satisfying $-1 \\leq z \\leq 1$. Let $S_{1}, S_{2}, \\ldots, S_{2022}$ be 2022 independent random rotations of $S$ about the origin $(0,0,0)$. The expected volume of the region $S_{1} \\cap S_{2} \\cap \\cdots \\cap S_{2022}$ can be expressed as $\\frac{a \\pi}{b}$, for relatively prime positive integers $a$ and $b$. Compute $100a + b$."
        },
        {
          "problem_text": "Problem:\nTwo points are selected independently and uniformly at random inside a regular hexagon. Compute the probability that a line passing through both of the points intersects a pair of opposite edges of the hexagon."
        }
      ]
    },
    {
      "id": 13353,
      "label": "Graph coloring and chromatic properties",
      "active_problem_rows": 266,
      "active_solution_rows": 346,
      "examples": [
        {
          "problem_text": "Problem:\n\nTwo colorings are distinct if there is no way to relabel the colors to transform one into the other. Equivalently, they are distinct if and only if there is some pair of vertices which are the same color in one coloring but different colors in the other. For what pairs $(n, k)$ of positive integers does there exist a finite graph with chromatic number $n$ which has exactly $k$ distinct good colorings using $n$ colors?"
        },
        {
          "problem_text": "Problem:\n\nThe chromatic number of the (infinite) plane, denoted by $\\chi$, is the smallest number of colors with which we can color the points on the plane in such a way that no two points of the same color are one unit apart.\nProve that $4 \\leq \\chi \\leq 7$."
        },
        {
          "problem_text": "For a graph $G$,\n$$\n\\begin{align*}\n\\chi_G &= \\min \\{k : G \\text{ has a } k \\text{ colouring}\\}, \\\\\n\\Delta_G &= \\max \\{\\text{degrees of vertices of } G\\}.\n\\end{align*}\n$$\n\na. Prove that for any simple connected graph $G$, $\\chi_G \\le \\Delta_G + 1$.\n\nb. A regular graph is a graph that every vertex has the same degree. Prove that if a simple connected graph $G$ is not regular, then $\\chi_G \\le \\Delta_G$."
        },
        {
          "problem_text": "Problem:\n\nA $k$-clique of a graph is a set of $k$ vertices such that all pairs of vertices in the clique are adjacent. The clique number of a graph is the size of the largest clique in the graph. Does there exist a graph which has a clique number smaller than its chromatic number?"
        },
        {
          "problem_text": "Problem:\n\nIn a connected graph, it is possible to reach any vertex from any other vertex by following the edges. A tree is a connected graph with $n$ vertices and $n-1$ edges for some positive integer $n$. Suppose $n \\geq 2$. What is the chromatic number of a tree having $n$ vertices? Prove your answer."
        },
        {
          "problem_text": "Problem:\n\na. If a single vertex (and all its incident edges) is removed from a finite graph, show that the graph's chromatic number cannot decrease by more than 1.\n\nb. Show that, for any $n>2$, there are infinitely many graphs with chromatic number $n$ such that removing any vertex (and all its incident edges) from the graph decreases its chromatic number."
        },
        {
          "problem_text": "Problem:\n\nGraph theory's Four-Color Theorem says that four colors are enough to color the regions in a plane so that no two adjacent regions receive the same color. The theorem was proved in 1976 by Kenneth Appel and Wolfgang Haken, 124 years after the Four-Color Problem was posed.\n\nFermat's Last Theorem in Number Theory was proved by Andrew Wiles in 1995, after 358 years of attempts by generations of mathematicians.\n\nIn 2003, Grigori Perelman completed the proof of a conjecture in topology. Considered as one of the seven millennium prize problems, the conjecture says that the sphere is the only type of bounded three-dimensional surface that contains no holes. Mathematicians worked on this conjecture for almost a century. What is the name of this conjecture that earned Perelman the Fields Medal which he refused to accept in 2006?"
        },
        {
          "problem_text": "Problem:\n\nSuppose $G$ is a graph with chromatic number $n$. Suppose there exist $k$ graphs $G_{1}, G_{2}, \\ldots, G_{k}$ having the same vertex set as $G$ such that $G_{1} \\cup G_{2} \\cup \\cdots \\cup G_{k}=G$ and each $G_{i}$ has chromatic number at most $2$. Show that $k \\geq \\left\\lceil \\log_{2}(n) \\right\\rceil$, and show that one can always find such a decomposition of $G$ into $\\left\\lceil \\log_{2}(n) \\right\\rceil$ graphs."
        },
        {
          "problem_text": "Problem:\n\nLet $P$ be a graph with one vertex $v_{n}$ for each positive integer $n$. If $a < b$, then an edge connects vertices $v_{a}$ and $v_{b}$ if and only if $\\frac{b}{a}$ is a prime number. What is the chromatic number of $P$? Prove your answer."
        },
        {
          "problem_text": "In a company of people some pairs are enemies. A group of people is called unsociable if the number of members in the group is odd and at least $3$, and it is possible to arrange all its members around a round table so that every two neighbors are enemies. Given that there are at most $2015$ unsociable groups, prove that it is possible to partition the company into $11$ parts so that no two enemies are in the same part."
        }
      ]
    },
    {
      "id": 2112,
      "label": "Mathematical recurrence relations for sequences",
      "active_problem_rows": 814,
      "active_solution_rows": 866,
      "examples": [
        {
          "problem_text": "Problem:\nA sequence of numbers is defined using the relation\n$$\na_{n} = -a_{n-1} + 6 a_{n-2}\n$$\nwhere $a_{1} = 2$, $a_{2} = 1$. Find $a_{100} + 3 a_{99}$."
        },
        {
          "problem_text": "a. Using the characteristic equation method or otherwise, find a formula in terms of $n$ for the sequence $a_0 = 1$, $a_1 = 4$ and $a_{n+2} = 5a_{n+1} - 6a_n$ for $n = 0, 1, 2, \\dots$\n\nb. Using the characteristic equation method or otherwise, find a formula in terms of $n$ for the sequence $b_0 = 3$, $b_1 = 7$ and $b_{n+2} = 4b_{n+1} - 4b_n$ for $n = 0, 1, 2, \\dots$"
        },
        {
          "problem_text": "$$\na_0 = 1, a_1 = 3 \\text{ and } a_{n+2} = 1 + \\left\\lfloor \\frac{a_{n+1}^2}{a_n} \\right\\rfloor \\text{ for all } n \\ge 0.\n$$\nShow that $a_{n+2} \\cdot a_n - a_{n+1}^2 = 2^n$ for all integers $n$."
        },
        {
          "problem_text": "Problem:\n\nConsider a sequence $x_{n}$ such that $x_{1}=x_{2}=1$, $x_{3} = \\frac{2}{3}$. Suppose that $x_{n} = \\frac{x_{n-1}^{2} x_{n-2}}{2 x_{n-2}^{2} - x_{n-1} x_{n-3}}$ for all $n \\geq 4$. Find the least $n$ such that $x_{n} \\leq \\frac{1}{10^{6}}$."
        },
        {
          "problem_text": "Let $(x_n)$, $n \\ge 1$, be a sequence of real numbers with $x_1 = 1$, such that $2x_{n+1} = 3x_n + \\sqrt{5x_n^2 - 4}$, for $n=1,2,3,...$\n\na. Prove that all terms of the sequence are natural numbers.\n\nβ. Examine if there exist a term of the sequence divisible by $2011$."
        },
        {
          "problem_text": "The sequence $\\{x_n\\}$ is defined by $x_1 = 5$ and $x_{k+1} = x_k^2 - 3x_k + 3$ for $k = 1, 2, 3, \\dots$. Prove that $x_k > 3^{2^{k-1}}$ for any positive integer $k$."
        },
        {
          "problem_text": "The progression $\\{x_n\\}$ is defined by the first two terms $x_1 = a$ and $x_2 = b$ and a recursive formula\n$$\nx_n = 3x_{n-1} - x_{n-2}\n$$\nfor $n \\ge 3$. Prove that there exist positive integers $a$ and $b$, such that the number $1 + x_n x_{n+1}$ is a perfect square for all $n$."
        },
        {
          "problem_text": "Problem:\nLet $a_{0} = -2$, $b_{0} = 1$, and for $n \\geq 0$, let\n$$\n\\begin{aligned}\n& a_{n+1} = a_{n} + b_{n} + \\sqrt{a_{n}^{2} + b_{n}^{2}} \\\\\n& b_{n+1} = a_{n} + b_{n} - \\sqrt{a_{n}^{2} + b_{n}^{2}}\n\\end{aligned}\n$$\nFind $a_{2012}$."
        },
        {
          "problem_text": "For nonnegative integers $m$ and $n$, the sequence $a(m, n)$ of real numbers is defined as follows: $a(0, 0)$ is equal to $2$, and for each natural number $n$, $a(0, n) = 1$ and $a(n, 0) = 2$. Also for $m, n \\in \\mathbb{N}$:\n$$\na(m, n) = a(m - 1, n) + a(m, n - 1)\n$$\nProve that for each natural number $k$, all roots of the polynomial $P_k(x) = \\sum_{i=0}^{k} a(i, 2k + 1 - 2i)x^i$ are real numbers."
        },
        {
          "problem_text": "Consider the sequence $a_{1} = 1$ and $a_{n+1} = \\frac{3 a_{n}^{2} + 1}{2} - a_{n}$ for $n = 1, 2, \\ldots$. Prove that if $n$ is a power of $3$ then $n$ divides $a_{n}$."
        }
      ]
    },
    {
      "id": 16618,
      "label": "Parity invariants and arguments in discrete mathematics",
      "active_problem_rows": 1158,
      "active_solution_rows": 973,
      "examples": [
        {
          "problem_text": "Given a square grid $n \\times n$ ($n \\ge 4$). Initially each of $n$ cells of one diagonal contains a sign “+” while each other cell contains a sign “-”. By one move it is allowed to choose a row or a column and replace each sign “-” by “+”, and vice versa. Prove that at any moment the number of signs “+” is not less than $n$. (R. Karasev)\n\nВ клетчатой таблице $n \\times n$ ($n \\ge 4$) поставлены $n$ знаков «+» в клетках одной диагонали и знаки «-» во всех остальных клетках. Разрешается в некоторой строке или в некотором столбце поменять все знаки на противоположные. Докажите, что после любого количества таких операций в таблице останется не менее $n$ плюсов. (Р. Карасёев)"
        },
        {
          "problem_text": "Problem:\nA polyhedron has an even number of edges. Show that we can place an arrow on each edge so that each vertex has an even number of arrows pointing towards it (on adjacent edges)."
        },
        {
          "problem_text": "Let $N \\ge 3$ be an odd positive integer. At the beginning in each square of an $N \\times N$ board there is number $0$. In one move one can choose two squares with a common side and increase or decrease by $1$ the numbers in those two squares. If after $K$ moves, the sums of numbers in every row and every column are all equal, show that $K$ is even. (USSR)"
        },
        {
          "problem_text": "Problem:\n\nThe number $2011$ is written on a blackboard. It is permitted to transform the numbers on it by two types of moves:\n\na) Given a number $n$, we can erase $n$ and write two nonnegative integers $a$ and $b$ such that $a+b=n$.\n\nb) Given two numbers $a$ and $b$, we can erase them and write their difference $a-b$, assuming this is positive or $0$.\n\nIs it possible that after a sequence of such moves, there is only one number on the blackboard and it is $0$?"
        },
        {
          "problem_text": "Problem:\n\nThe finite sequence $\\{a_n\\}$ has each member $0$, $1$ or $2$. A move involves replacing any two unequal members of the sequence by a single member different from either. A series of moves results in a single number. Prove that no series of moves can terminate in a (single) different number."
        },
        {
          "problem_text": "Problem:\n\nIn any word with letters $a$ and $b$ the following changes are allowed: $a b a \\rightarrow b$, $b \\rightarrow a b a$, $b b a \\rightarrow a$ and $a \\rightarrow b b a$. Is it possible to obtain the word $b \\underbrace{a a \\ldots a}_{2003}$ from the word $\\underbrace{a a \\ldots a}_{2003} b$?"
        },
        {
          "problem_text": "Each of the small squares of a $50 \\times 50$ table is coloured in red or blue. Initially all squares are red. A step means changing the colour of all squares on a row or on a column.\n\na) Prove that there exists no sequence of steps, such that at the end there are exactly $2011$ blue squares.\n\nb) Describe a sequence of steps, such that at the end exactly $2010$ squares are blue."
        },
        {
          "problem_text": "Given is an $m \\times m$ table with $2n$ distinct unit squares marked with a ring ($2n \\le m^2$). Juku wishes to connect these $2n$ rings into pairs using $n$ (possibly curved) lines in a way that meets the following conditions:\n(1) Each line begins from some ring and ends in some other ring;\n(2) Every two unit squares visited by the same line one after another have a common side;\n(3) No two lines (including their endpoints) visit a common unit square;\n(4) No line visits the same unit square more than once.\nProve that the sum of the numbers of unit squares visited by the lines is either always even or always odd, no matter of how Juku draws the lines."
        },
        {
          "problem_text": "Alice is drawing a shape on a piece of paper. She starts by placing her pencil at the origin, and then draws line segments of length $1$, alternating between vertical and horizontal segments. Eventually, her pencil returns to the origin, forming a closed, non-self-intersecting shape. Show that the area of this shape is even if and only if its perimeter is a multiple of eight."
        },
        {
          "problem_text": "100 points lie on the perimeter of a circle and they are arbitrary labeled by $1, 2, \\ldots, 100$. We call a triangle **clockwise** if the increasing order of its vertices is in a clockwise fashion. Prove that it is not possible to have exactly $2017$ clockwise triangles."
        }
      ]
    }
  ],
  "display_formatting": [
    {
      "problem_id": "0lb0",
      "change": "Added display-math delimiters around the initial recurrence; original problem text is preserved in problem_text_original."
    }
  ]
};
