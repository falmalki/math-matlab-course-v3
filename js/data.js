// Course Data - Mathematical Spiral Curriculum (6 Loops, 12 Weeks)
// Reframed for Mathematics Students

const courseData = {
    modules: [
        // ============================================================
        // LOOP 1: FOUNDATIONS (Weeks 1-2)
        // ============================================================
        {
            id: 1,
            loop: 1,
            title: "Computational Foundations",
            subtitle: "Vectors, Matrices & Symbolic Objects",
            duration: "3 hours",
            week: "Week 1",
            sections: [
                {
                    title: "MATLAB Environment & Syntax",
                    content: `<h2>Introduction to MATLAB</h2>
<p>MATLAB (Matrix Laboratory) is a powerful computational environment for numerical and symbolic mathematics.</p>
<h3>Basic Arithmetic</h3>
<pre><code class="language-matlab">% Arithmetic operations
2 + 3          % Addition
10 - 4         % Subtraction
5 * 7          % Multiplication
2^10           % Exponentiation
sqrt(2)        % Square root

% Variables
x = 5
who           % List variables
clear         % Clear workspace</code></pre>
<h3>Numeric vs Symbolic</h3>
<pre><code class="language-matlab">% Numeric
sqrt(2)        % 1.4142...

% Symbolic
syms x
sqrt(sym(2))   % 2^(1/2)</code></pre>`
                },
                {
                    title: "Vectors & Matrices",
                    content: `<h2>Creating Vectors and Matrices</h2>
<pre><code class="language-matlab">v = [1 2 3 4 5]           % Row vector
v = 1:5                    % 1,2,3,4,5
v = linspace(0,10,5)       % 5 points

A = [1 2 3; 4 5 6; 7 8 9] % Matrix

zeros(3,3), ones(3,3), eye(3)
rand(3,3), hilb(4)</code></pre>
<h3>Matrix Operations</h3>
<pre><code class="language-matlab">A = [1 2; 3 4]
det(A), inv(A), eig(A), svd(A)</code></pre>`
                },
                {
                    title: "Indexing",
                    content: `<h2>Matrix Indexing</h2>
<pre><code class="language-matlab">A(2,3)           % Row 2, Col 3
A(2,:)           % Entire row 2
A(:,3)           % Entire col 3
A(1:2, 2:3)     % Submatrix</code></pre>
<h3>Element-wise vs Matrix</h3>
<pre><code class="language-matlab">A .* B          % Element-wise
A * B           % Matrix multiply</code></pre>`
                }
            ],
            exercises: [
                { question: "Create 4x4 identity", answer: "eye(4)" },
                { question: "det(eye(5))", answer: "1" },
                { question: "Row 2 from A", answer: "A(2,:)" }
            ]
        },
        {
            id: 2,
            loop: 1,
            title: "Mathematical Visualization",
            subtitle: "2D, 3D & Animated Plots",
            duration: "3 hours",
            week: "Week 2",
            sections: [
                {
                    title: "2D Plotting",
                    content: `<h2>Basic 2D Plots</h2>
<pre><code class="language-matlab">x = linspace(0, 2*pi, 100);
y = sin(x);
plot(x, y)
xlabel('x'), ylabel('sin(x)')
grid on

% Multiple curves
plot(x, sin(x), 'b-', x, cos(x), 'r--')
legend('sin', 'cos')</code></pre>
<h3>Subplots & Advanced</h3>
<pre><code class="language-matlab">subplot(2,2,1), plot(x,sin(x))
subplot(2,2,2), plot(x,cos(x))
loglog, semilogx, semilogy, polar</code></pre>`
                },
                {
                    title: "3D Plotting",
                    content: `<h2>3D Surface Plots</h2>
<pre><code class="language-matlab">[x,y] = meshgrid(-3:0.1:3);
z = x.^2 + y.^2;

surf(x,y,z)
xlabel('x'), ylabel('y'), zlabel('z')
contour(x,y,z, 20)
mesh(x,y,z)</code></pre>`
                },
                {
                    title: "Parametric & Animation",
                    content: `<h2>Parametric Curves</h2>
<pre><code class="language-matlab">% Helix
t = linspace(0, 10*pi);
plot3(cos(t), sin(t), t/(2*pi))

% Sphere
[u,v] = meshgrid(linspace(0,2*pi), linspace(0,pi));
x = sin(v).*cos(u);
surf(x, sin(v).*sin(u), cos(v))</code></pre>`
                }
            ],
            exercises: [
                { question: "Basic 2D plot", answer: "plot(x,y)" },
                { question: "Add grid", answer: "grid on" },
                { question: "2x1 subplot #1", answer: "subplot(2,1,1)" }
            ]
        },

        // ============================================================
        // LOOP 2: NUMERICAL ANALYSIS (Weeks 3-4)
        // ============================================================
        {
            id: 3,
            loop: 2,
            title: "Root Finding Algorithms",
            subtitle: "Bisection to Newton",
            duration: "3 hours",
            week: "Week 3",
            sections: [
                {
                    title: "Bisection Method",
                    content: `<h2>Intermediate Value Theorem</h2>
<p>If f continuous on [a,b] and f(a)f(b) < 0, root exists in (a,b).</p>
<pre><code class="language-matlab">f = @(x) x^2 - 2; a=1; b=2;
for k=1:100
    c=(a+b)/2;
    if f(a)*f(c)<0, b=c; else, a=c; end
    if (b-a)/2 < 1e-10, break; end
end
c  % sqrt(2)</code></pre>
<h3>Convergence</h3>
<p>Error halves each iteration: <strong>Linear</strong></p>`
                },
                {
                    title: "Newton's Method",
                    content: `<h2>Newton-Raphson</h2>
<p>x_{n+1} = x_n - f(x_n)/f'(x_n)</p>
<p><strong>Quadratic convergence</strong></p>
<pre><code class="language-matlab">f = @(x) x^2 - 2;
df = @(x) 2*x;
x0 = 1;
for k=1:10
    x1 = x0 - f(x0)/df(x0);
    if abs(x1-x0)<1e-12, break; end
    x0 = x1;
end</code></pre>`
                },
                {
                    title: "Secant & Fixed Point",
                    content: `<h2>Secant Method</h2>
<p>No derivative needed</p>
<pre><code class="language-matlab">f=@(x) x^2-2; x0=1; x1=2;
for k=1:10
    x2 = x1 - f(x1)*(x1-x0)/(f(x1)-f(x0));
    x0=x1; x1=x2;
end</code></pre>
<h2>Fixed Point Iteration</h2>
<p>Banach: if |g'(x)| < 1, unique fixed point</p>`
                }
            ],
            exercises: [
                { question: "Newton formula", answer: "x - f/f'" },
                { question: "Bisection convergence", answer: "Linear" },
                { question: "Newton convergence", answer: "Quadratic" }
            ]
        },
        {
            id: 4,
            loop: 2,
            title: "Numerical Integration",
            subtitle: "Trapezoidal to Gaussian",
            duration: "3 hours",
            week: "Week 4",
            sections: [
                {
                    title: "Trapezoidal Rule",
                    content: `<h2>Approximate Area</h2>
<p>∫f(x)dx ≈ h[f(x₀)/2 + f(x₁) + ... + f(xₙ)/2]</p>
<pre><code class="language-matlab">f=@(x) exp(-x^2);
a=0; b=1; n=100; h=(b-a)/n;
x=linspace(a,b,n+1); y=f(x);
T = h*(y(1)/2 + sum(y(2:end-1)) + y(end)/2)</code></pre>`
                },
                {
                    title: "Simpson's Rule",
                    content: `<h2>Parabolic Approximation</h2>
<p>Exact for cubics</p>
<pre><code class="language-matlab">% Simpson's 1/3: h/3[f₀ + 4f₁ + 2f₂ + 4f₃ + ... + fₙ]
% Requires odd number of intervals</code></pre>`
                },
                {
                    title: "Gaussian Quadrature",
                    content: `<h2>n-point Gaussian</h2>
<p><strong>Theorem:</strong> Exact up to degree 2n-1</p>
<pre><code class="language-matlab">% 2-point: exact for degree ≤3
% 3-point: exact for degree ≤5

% MATLAB
I = integral(@(x) exp(-x^2), 0, Inf)</code></pre>
<h3>Adaptive</h3>
<p>integral() automatically adapts</p>`
                }
            ],
            exercises: [
                { question: "Gaussian n=3 exact up to?", answer: "degree 5" },
                { question: "Simpson error order", answer: "O(h^4)" },
                { question: "Trapezoidal exact for", answer: "Linears" }
            ]
        },

        // ============================================================
        // LOOP 3: LINEAR ALGEBRA (Weeks 5-6)
        // ============================================================
        {
            id: 5,
            loop: 3,
            title: "Eigenvalues & SVD",
            subtitle: "Spectral Theory",
            duration: "3 hours",
            week: "Week 5",
            sections: [
                {
                    title: "Eigenvalue Problems",
                    content: `<h2>Ax = λx</h2>
<p><strong>Theorem:</strong> Characteristic polynomial det(A-λI)=0</p>
<pre><code class="language-matlab">A = [4 2; 1 3];
[V,D] = eig(A);
eigenvalues = diag(D)</code></pre>
<h3>Power Iteration</h3>
<p>Find dominant eigenvalue</p>`
                },
                {
                    title: "Singular Value Decomposition",
                    content: `<h2>A = UΣV^T</h2>
<p>U,V orthogonal, Σ diagonal with σ₁ ≥ σ₂ ≥ ...</p>
<pre><code class="language-matlab">A = [1 2 3; 4 5 6; 7 8 9];
[U,S,V] = svd(A);
rank = sum(diag(S) > 1e-10)</code></pre>
<h3>Image Compression</h3>
<p>Keep top k singular values</p>`
                },
                {
                    title: "Condition Number",
                    content: `<h2>cond(A) = ||A||·||A⁻¹||</h2>
<p>Measures sensitivity to perturbations</p>
<pre><code class="language-matlab">cond(rand(5,5))     % Well-conditioned
cond(hilb(10))      % Ill-conditioned!

% Error: rel_error ≤ cond(A) × data_error</code></pre>`
                }
            ],
            exercises: [
                { question: "SVD = ?", answer: "UΣV^T" },
                { question: "Rank = ?", answer: "Non-zero σ" },
                { question: "cond(I)", answer: "1" }
            ]
        },
        {
            id: 6,
            loop: 3,
            title: "Matrix Decompositions",
            subtitle: "LU, QR, Cholesky",
            duration: "3 hours",
            week: "Week 6",
            sections: [
                {
                    title: "LU Decomposition",
                    content: `<h2>A = LU</h2>
<pre><code class="language-matlab">A = [4 3 2; 2 3 1; 1 1 1];
[L,U,P] = lu(A);

% Solve Ax=b: y=L\(P*b); x=U\y</code></pre>
<h3>Pivoting</h3>
<p>Partial: swap rows</p>`
                },
                {
                    title: "Cholesky",
                    content: `<h2>A = R^TR (SPD matrices)</h2>
<pre><code class="language-matlab">A = [4 2 1; 2 5 2; 1 2 4];
R = chol(A);  % A = R'*R</code></pre>
<h3>Applications</h3>
<p>Quadratic minimization, Kalman filter</p>`
                },
                {
                    title: "Iterative Solvers",
                    content: `<h2>Jacobi, Gauss-Seidel, CG</h2>
<pre><code class="language-matlab">% Conjugate Gradient (SPD)
x = pcg(A, b);

% Jacobi: x = D^(-1)(b - (L+U)x)</code></pre>`
                }
            ],
            exercises: [
                { question: "Cholesky needs?", answer: "SPD" },
                { question: "CG for?", answer: "SPD" },
                { question: "L is?", answer: "Lower triangular" }
            ]
        },

        // ============================================================
        // LOOP 4: DIFFERENTIAL EQUATIONS (Weeks 7-8)
        // ============================================================
        {
            id: 7,
            loop: 4,
            title: "ODEs - Basic Methods",
            subtitle: "Euler to Runge-Kutta",
            duration: "3 hours",
            week: "Week 7",
            sections: [
                {
                    title: "Euler's Method",
                    content: `<h2>y_{n+1} = y_n + hf(t_n,y_n)</h2>
<p>Error: <strong>O(h)</strong></p>
<pre><code class="language-matlab">f=@(t,y) -y+sin(t);
t0=0; y0=1; h=0.1;
t=t0:h:5; y(1)=y0;
for i=1:length(t)-1
    y(i+1) = y(i) + h*f(t(i),y(i));
end
plot(t,y)</code></pre>`
                },
                {
                    title: "Runge-Kutta 4",
                    content: `<h2>O(h^4) Accuracy</h2>
<p>y_{n+1} = y_n + h/6(k₁+2k₂+2k₃+k₄)</p>
<pre><code class="language-matlab">for i=1:n
    k1=f(t(i),y(i));
    k2=f(t(i)+h/2,y(i)+h*k1/2);
    k3=f(t(i)+h/2,y(i)+h*k2/2);
    k4=f(t(i)+h,y(i)+h*k3);
    y(i+1)=y(i)+(h/6)*(k1+2*k2+2*k3+k4);
end</code></pre>`
                },
                {
                    title: "Systems of ODEs",
                    content: `<h2>Lotka-Volterra</h2>
<pre><code class="language-matlab">f = @(t,Y) [1*Y(1)-0.1*Y(1)*Y(2);
            0.01*Y(1)*Y(2)-1*Y(2)];
[t,Y] = ode45(f, [0,50], [10;10]);
plot(t,Y(:,1),t,Y(:,2))</code></pre>`
                }
            ],
            exercises: [
                { question: "Euler error", answer: "O(h)" },
                { question: "RK4 error", answer: "O(h^4)" },
                { question: "Solve systems with", answer: "ode45" }
            ]
        },
        {
            id: 8,
            loop: 4,
            title: "ODEs - Advanced & PDEs",
            subtitle: "Stiff & Method of Lines",
            duration: "3 hours",
            week: "Week 8",
            sections: [
                {
                    title: "Adaptive Step Size",
                    content: `<h2>RK45 Embedded Methods</h2>
<p>4th + 5th order to estimate error</p>
<pre><code class="language-matlab">options = odeset('RelTol',1e-6);
[t,y] = ode45(f, [0,10], y0, options);
% h_new = h*(tol/E)^(1/5)</code></pre>`
                },
                {
                    title: "Stiff Equations",
                    content: `<h2>Large eigenvalue spread</h2>
<pre><code class="language-matlab">% Stiff: y' = -1000y + sin(t)
f_stiff = @(t,y) -1000*y+sin(t);

% Explicit Euler: h < 0.002
% Implicit Euler: stable any h</code></pre>
<h3>Implicit Methods</h3>
<p>Backward Euler, BDF</p>`
                },
                {
                    title: "Method of Lines",
                    content: `<h2>Heat Equation: u_t = αu_xx</h2>
<pre><code class="language-matlab">n=20; hx=1/(n+1);
A = (1/hx^2)*spdiags([1 -2 1],[-1 0 1],n,n);
f = @(t,u) alpha*A*u;
[t,u] = ode15s(f, [0,1], u0);</code></pre>`
                }
            ],
            exercises: [
                { question: "Stiff has", answer: "Large negative λ" },
                { question: "MOL converts PDE to", answer: "ODEs" },
                { question: "ode15s for", answer: "Stiff" }
            ]
        },

        // ============================================================
        // LOOP 5: SYMBOLIC MATHEMATICS (Weeks 9-10)
        // ============================================================
        {
            id: 9,
            loop: 5,
            title: "Symbolic Integration & Series",
            subtitle: "Exact Computation",
            duration: "3 hours",
            week: "Week 9",
            sections: [
                {
                    title: "Differentiation",
                    content: `<h2>Symbolic Derivatives</h2>
<pre><code class="language-matlab">syms x y
diff(x^3)              % 3*x^2
diff(x^3,x,2)           % 6*x
f = x^2*y + x*y^2;
diff(f,x)               % 2*x*y + y^2</code></pre>
<h3>Limits</h3>
<pre><code class="language-matlab">limit(sin(x)/x, x, 0)       % 1
limit((1+1/x)^x, x, Inf)    % e</code></pre>`
                },
                {
                    title: "Integration",
                    content: `<h2>Symbolic Integration</h2>
<pre><code class="language-matlab">syms x
int(x^2, x)            % x^3/3
int(sin(x), x)         % -cos(x)
int(exp(-x^2), x)      % sqrt(pi)*erf(x)/2

int(x^2,x,0,1)         % 1/3
int(sin(x),x,0,pi)     % 2</code></pre>
<h3>Non-elementary</h3>
<p>Returns erf, Ei, Si</p>`
                },
                {
                    title: "Series Expansions",
                    content: `<h2>Taylor Series</h2>
<pre><code class="language-matlab">syms x
taylor(exp(x), x, 'Order', 6)
% 1 + x + x^2/2 + x^3/6 + ...

taylor(exp(x), x, 'ExpansionPoint', 1)</code></pre>
<h3>Multivariate</h3>
<pre><code class="language-matlab">syms y
taylor(exp(x+y), x, 'Order', 4)</code></pre>`
                }
            ],
            exercises: [
                { question: "diff(int(f)) = ?", answer: "f" },
                { question: "int(diff(f)) = ?", answer: "f+C" },
                { question: "taylor error", answer: "O(x^n)" }
            ]
        },
        {
            id: 10,
            loop: 5,
            title: "Transforms & Special Functions",
            subtitle: "Laplace, Fourier, Gamma, Bessel",
            duration: "3 hours",
            week: "Week 10",
            sections: [
                {
                    title: "Laplace Transforms",
                    content: `<h2>L{f(t)} = ∫e^(-st)dt</h2>
<pre><code class="language-matlab">syms s t
laplace(1,t,s)         % 1/s
laplace(sin(t),t,s)    % 1/(s^2+1)
laplace(exp(t),t,s)    % 1/(s-1)</code></pre>
<h3>Solve ODEs</h3>
<pre><code class="language-matlab">ode = diff(y,t,2) + y == 1;
Y = laplace(ode,t,s);
y = ilaplace(Y,s,t)</code></pre>`
                },
                {
                    title: "Special Functions",
                    content: `<h2>Gamma Function</h2>
<p>Γ(z) = ∫t^(z-1)e^(-t)dt</p>
<pre><code class="language-matlab">gamma(5)            % 24
gamma(1/2)          % sqrt(pi)

beta(z,w), psi(z)  % Beta, Digamma</code></pre>
<h3>Bessel Functions</h3>
<pre><code class="language-matlab">besselj(0,x), bessely(0,x)
besseli(0,x), besselk(0,x)
legendreP(3,x)</code></pre>`
                },
                {
                    title: "Groebner Bases",
                    content: `<h2>Polynomial Systems</h2>
<pre><code class="language-matlab">syms x y z
p1 = x^2 + y + z - 1;
p2 = x + y^2 + z - 1;
G = grobner([p1,p2,p3],[x,y,z]);
solve(G,[x,y,z])</code></pre>`
                }
            ],
            exercises: [
                { question: "laplace(sin)", answer: "1/(s^2+1)" },
                { question: "Γ(1/2)", answer: "sqrt(pi)" },
                { question: "Groebner for", answer: "Polynomial systems" }
            ]
        },

        // ============================================================
        // LOOP 6: CAPSTONE (Weeks 11-12)
        // ============================================================
        {
            id: 11,
            loop: 6,
            title: "Capstone Project",
            subtitle: "Research & Applications",
            duration: "6 hours",
            week: "Weeks 11-12",
            sections: [
                {
                    title: "Project Overview",
                    content: `<h2>Capstone Requirements</h2>
<p>Independent research project applying computational mathematics.</p>
<ul>
<li>Must include symbolic + numerical approaches</li>
<li>10+ figures with proper mathematical labeling</li>
<li>Historical context for methods used</li>
<li>Peer-reviewed mathematical exposition</li>
</ul>`
                },
                {
                    title: "Research Tracks",
                    content: `<h2>Choose Your Track</h2>
<h3>Track A: Number Theory</h3>
<ul>
<li>Prime distribution & Riemann zeta</li>
<li>Prime gaps visualization</li>
<li>Modular arithmetic applications</li>
</ul>
<h3>Track B: Graph Theory</h3>
<ul>
<li>Spectral graph properties</li>
<li>Adjacency/Laplacian eigenvalues</li>
<li>Network analysis</li>
</ul>
<h3>Track C: Dynamical Systems</h3>
<ul>
<li>Chaos in discrete maps</li>
<li>Logistic map, Henon map</li>
<li>Lyapunov exponents</li>
</ul>
<h3>Track D: Approximation Theory</h3>
<ul>
<li>Best polynomial approximation</li>
<li>Chebyshev vs Taylor</li>
<li>Remez algorithm</li>
</ul>`
                },
                {
                    title: "Deliverables",
                    content: `<h2>Final Submission</h2>
<ol>
<li><strong>Code:</strong> Well-commented MATLAB/Python</li>
<li><strong>Report:</strong> 10-15 pages, LaTeX</li>
<li><strong>Visualizations:</strong> Publication-quality figures</li>
<li><strong>Presentation:</strong> 15-minute talk</li>
</ol>
<h3>Assessment Criteria</h3>
<ul>
<li>Mathematical rigor (40%)</li>
<li>Computational implementation (30%)</li>
<li>Visualization quality (20%)</li>
<li>Writing clarity (10%)</li>
</ul>`
                }
            ],
            exercises: [
                { question: "Choose a track and start researching!", answer: "" }
            ]
        }
    ]
};
