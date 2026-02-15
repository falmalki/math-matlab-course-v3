// Course Data - All Modules Content
const courseData = {
    modules: [
        {
            id: 1,
            title: "Introduction to MATLAB",
            duration: "3 hours",
            sections: [
                {
                    title: "MATLAB Environment",
                    content: `<h2>Welcome to MATLAB</h2><p>MATLAB (Matrix Laboratory) is a powerful computational environment for numerical computing.</p><h3>Basic Commands</h3><pre><code class="language-matlab">% Arithmetic
2 + 3          % Addition
10 - 4         % Subtraction
5 * 7          % Multiplication
2^10           % Exponentiation

% Variables
x = 5
who           % List variables
clear         % Clear workspace</code></pre>`
                },
                {
                    title: "Variables & Data Types",
                    content: `<h2>Variables and Data Types</h2><pre><code class="language-matlab">% Numeric
a = 5               % double
int8(100)          % 8-bit signed

% Logical
true                % logical true
false               % logical false

% Character
'Hello'            % string</code></pre>`
                },
                {
                    title: "Numeric vs Symbolic",
                    content: `<h2>Numeric vs Symbolic</h2><pre><code class="language-matlab">% Numeric: floating-point
sqrt(2)            % 1.4142

% Symbolic: exact
syms x
sqrt(sym(2))       % 2^(1/2)</code></pre>`
                },
                {
                    title: "Basic Plotting",
                    content: `<h2>Basic Plotting</h2><pre><code class="language-matlab">x = 0:0.1:10;
y = sin(x);
plot(x, y)

% Multiple curves
plot(x, sin(x), 'b-', x, cos(x), 'r--')
legend('sin', 'cos')
grid on</code></pre>`
                }
            ],
            exercises: [
                { question: "Calculate 17 + 28 - 43", answer: "2" },
                { question: "What command lists all variables?", answer: "who" }
            ]
        },
        {
            id: 2,
            title: "Vectors, Matrices & Operations",
            duration: "3 hours",
            sections: [
                { title: "Creating Vectors", content: `<h2>Vectors</h2><pre><code class="language-matlab">v = [1 2 3 4 5]     % Row
v = 1:5             % 1,2,3,4,5
v = 1:2:10          % 1,3,5,7,9
v = linspace(0,10,5)</code></pre>` },
                { title: "Creating Matrices", content: `<h2>Matrices</h2><pre><code class="language-matlab">A = [1 2 3; 4 5 6]
zeros(3,3)         % All zeros
eye(3)              % Identity
rand(3,3)          % Random [0,1]
hilb(4)            % Hilbert</code></pre>` },
                { title: "Indexing", content: `<h2>Indexing</h2><pre><code class="language-matlab">A(2,3)             % Row 2, Col 3
A(2,:)             % Entire row 2
A(:,3)             % Entire column 3
A(1:2,2:3)         % Submatrix</code></pre>` },
                { title: "Operations", content: `<h2>Operations</h2><pre><code class="language-matlab">A + B               % Addition
A .* B             % Element-wise
A * B               % Matrix multiply
A'                  % Transpose</code></pre>` }
            ],
            exercises: [
                { question: "Create even 0-20", answer: "0:2:20" },
                { question: "linspace(0,10,5) = ?", answer: "[0 2.5 5 7.5 10]" }
            ]
        },
        {
            id: 3,
            title: "Functions & Visualization",
            duration: "3 hours",
            sections: [
                { title: "Anonymous Functions", content: `<h2>Functions</h2><pre><code class="language-matlab">f = @(x) x.^2
g = @(x,y) sqrt(x.^2+y.^2)
g(3,4)</code></pre>` },
                { title: "2D Plotting", content: `<h2>2D Plots</h2><pre><code class="language-matlab">plot(x,y)
subplot(2,2,1)
plot(x,sin(x))</code></pre>` },
                { title: "3D Plotting", content: `<h2>3D Plots</h2><pre><code class="language-matlab">[x,y] = meshgrid(-3:3);
z = x.^2 + y.^2;
surf(x,y,z)</code></pre>` }
            ],
            exercises: [{ question: "surf creates?", answer: "3D surface" }]
        },
        {
            id: 4,
            title: "Calculus - Differentiation",
            duration: "3 hours",
            sections: [
                { title: "Symbolic Diff", content: `<pre><code class="language-matlab">syms x
diff(x^2)           % 2*x
diff(x^3, x, 2)     % 6*x</code></pre>` },
                { title: "Partial Derivatives", content: `<pre><code class="language-matlab">syms x y
f = x^2*y + x*y^2;
diff(f, x)          % 2*x*y + y^2</code></pre>` },
                { title: "Limits", content: `<pre><code class="language-matlab">limit(sin(x)/x, x, 0)    % 1
limit((1+1/x)^x, x, Inf) % e</code></pre>` },
                { title: "Taylor Series", content: `<pre><code class="language-matlab">taylor(exp(x), x, 'Order', 6)</code></pre>` }
            ],
            exercises: [{ question: "diff(x^3,x,2) = ?", answer: "6*x" }]
        },
        {
            id: 5,
            title: "Calculus - Integration",
            duration: "3 hours",
            sections: [
                { title: "Symbolic Integration", content: `<pre><code class="language-matlab">int(x^2)             % x^3/3
int(sin(x),0,pi)    % 2
int(exp(-x),0,Inf) % 1</code></pre>` },
                { title: "Numerical Integration", content: `<pre><code class="language-matlab">trapz(x,y)
integral(@(x)x.^2,0,1)</code></pre>` }
            ],
            exercises: [{ question: "int(x^2,0,1) = ?", answer: "1/3" }]
        },
        {
            id: 6,
            title: "Root Finding Methods",
            duration: "3 hours",
            sections: [
                { title: "Bisection", content: `<h2>Bisection Method</h2><p>Error halves each iteration (linear)</p>` },
                { title: "Newton's Method", content: `<h2>Newton's Method</h2><p>x_new = x - f(x)/f'(x)<br>Quadratic convergence</p>` },
                { title: "Secant Method", content: `<h2>Secant Method</h2><p>No derivative needed<br>Superlinear convergence</p>` }
            ],
            exercises: [{ question: "Newton has quadratic/linear?", answer: "Quadratic" }]
        },
        {
            id: 7,
            title: "Numerical Integration (Advanced)",
            duration: "3 hours",
            sections: [
                { title: "Gaussian Quadrature", content: `<h2>Gaussian</h2><p>Integrates exactly up to degree 2n-1</p>` },
                { title: "Adaptive Quadrature", content: `<h2>Adaptive</h2><p>Adjusts step size based on error</p>` }
            ],
            exercises: [{ question: "Gaussian n=3 exact up to?", answer: "degree 5" }]
        },
        {
            id: 8,
            title: "Linear Algebra - Matrices",
            duration: "3 hours",
            sections: [
                { title: "LU Decomposition", content: `<h2>LU</h2><p>A = LU</p>` },
                { title: "Cholesky", content: `<h2>Cholesky</h2><p>A = R'R for SPD</p>` },
                { title: "Iterative Methods", content: `<h2>Iterative</h2><p>Jacobi, Gauss-Seidel, CG</p>` }
            ],
            exercises: [{ question: "CG for SPD matrices", answer: "n iterations" }]
        },
        {
            id: 9,
            title: "Eigenvalues & SVD",
            duration: "3 hours",
            sections: [
                { title: "Eigenvalues", content: `<h2>Eigenvalues</h2><p>Ax = λx</p>` },
                { title: "SVD", content: `<h2>SVD</h2><p>A = UΣVᵀ</p>` },
                { title: "Applications", content: `<h2>Applications</h2><p>Compression, PCA</p>` }
            ],
            exercises: [{ question: "rank = ?", answer: "non-zero singular values" }]
        },
        {
            id: 10,
            title: "ODEs - Basic Methods",
            duration: "3 hours",
            sections: [
                { title: "Euler's Method", content: `<h2>Euler</h2><p>y_{n+1} = y_n + hf(t_n,y_n)<br>Error O(h)</p>` },
                { title: "Runge-Kutta 4", content: `<h2>RK4</h2><p>Error O(h^4)</p>` }
            ],
            exercises: [{ question: "RK4 error?", answer: "O(h^4)" }]
        },
        {
            id: 11,
            title: "ODEs - Advanced Methods",
            duration: "3 hours",
            sections: [
                { title: "Adaptive", content: `<h2>Adaptive RK45</h2><p>Adjusts step size</p>` },
                { title: "Stiff Equations", content: `<h2>Stiff</h2><p>Implicit methods needed</p>` },
                { title: "Shooting Method", content: `<h2>Shooting</h2><p>BVP → IVP</p>` }
            ],
            exercises: [{ question: "Stiff has large negative eigenvalues", answer: "true" }]
        },
        {
            id: 12,
            title: "PDEs - Introduction",
            duration: "3 hours",
            sections: [
                { title: "Heat Equation", content: `<h2>Heat</h2><p>u_t = αu_xx (parabolic)</p>` },
                { title: "Wave Equation", content: `<h2>Wave</h2><p>u_tt = c^2u_xx</p>` },
                { title: "Method of Lines", content: `<h2>Method of Lines</h2><p>Discretize space, solve ODEs</p>` }
            ],
            exercises: [{ question: "Heat is?", answer: "parabolic" }]
        },
        {
            id: 13,
            title: "Series & Transforms",
            duration: "3 hours",
            sections: [
                { title: "Fourier Series", content: `<h2>Fourier</h2><p>Trigonometric expansion</p>` },
                { title: "Laplace Transform", content: `<h2>Laplace</h2><p>Transforms ODEs to algebra</p>` }
            ],
            exercises: [{ question: "Fourier uses?", answer: "sin/cos" }]
        },
        {
            id: 14,
            title: "Special Functions",
            duration: "3 hours",
            sections: [
                { title: "Gamma Function", content: `<h2>Gamma</h2><p>Γ(n+1) = n!<br>Γ(1/2) = √π</p>` },
                { title: "Bessel Functions", content: `<h2>Bessel</h2><p>J_ν(x), Y_ν(x)</p>` },
                { title: "Error Function", content: `<h2>Error Function</h2><p>erf(x)</p>` }
            ],
            exercises: [{ question: "Γ(1/2) = ?", answer: "sqrt(pi)" }]
        },
        {
            id: 15,
            title: "Capstone Project",
            duration: "3 hours",
            sections: [
                { title: "Overview", content: `<h2>Capstone</h2><p>Independent research project applying computational mathematics.</p>` },
                { title: "Tracks", content: `<h2>Research Tracks</h2><ul><li>Number Theory</li><li>Graph Theory</li><li>Dynamical Systems</li><li>Approximation Theory</li></ul>` }
            ],
            exercises: [{ question: "Choose a track and start researching!", answer: "" }]
        }
    ]
};
