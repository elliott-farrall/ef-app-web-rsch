export const experiences = [
  {
    company: "University of Surrey - Learning Development",
    time: "Oct 2021 - May 2025",
    title: "Postgraduate Tutor",
    location: "Guildford, UK",
    description: "Maths and Statistics Advice team (part-time)",
  },
  {
    company: "University of Surrey - Department of Mathematics",
    time: "Sep 2021 - May 2025",
    title: "Demonstrator",
    location: "Guildford, UK",
    description: "Mathematics, Data Science and Engineering",
  },
  {
    company: "The Ashcombe School",
    time: "Sep 2018 - Aug 2019",
    title: "Mathematics Instructor",
    location: "Dorking, UK",
    description: "Teaching assistant for students aged 11-18",
  },
];

export const education = [
  {
    school: "University of Surrey",
    time: "Sep 2021 - Sep 2025",
    degree: "PhD in Mathematics",
    location: "Guildford, UK",
    description: "Calculus of Variations and Nonlinear Elasticity",
  },
  {
    school: "University of Surrey",
    time: "Sep 2016 - Aug 2021",
    degree: "MMATH in Mathematics",
    location: "Guildford, UK",
    description: "Analysis, Algebra, Topology and Geometry",
  },
];

export const awards = [
  {
    title: "School PGR Researcher of the Year",
    time: "2025",
    description: "Also nominated for a Vice Chancellor's Award",
  },
  {
    title: "EPSRC Studentship",
    time: "2021",
    description: "Topics in the multi-dimensional calculus of variations",
  },
  {
    title: "Stephen Gourley Prize.",
    time: "2021",
    description: "For an excellent final year project",
  },
  {
    title: "Third Year Departmental Prize",
    time: "2020",
    description: "For the best performance in Level 6",
  },
  {
    title: "Second Year Departmental Prize",
    time: "2018",
    description: "For the best performance in Level 5",
  },
  {
    title: "LMS Undergraudate Research Bursary with department matched funding",
    time: "2018",
    description:
      "Bifurcations and dynamics in circle maps derived from 'threshold' dynamical systems",
  },
  {
    title: "First Year Departmental Prize",
    time: "2017",
    description: "For the best performance in Level 4",
  },
];

export const roles = [
  {
    title: "Student Conference Committee Member",
    time: "2023",
  },
  {
    title: "PGR Student Representative",
    time: "2022 - 2024",
  },
  {
    title: "Maths Student Mentor Scheme Coordinator",
    time: "2022 - 2023",
  },
  {
    title: "Vice President of MathSoc",
    time: "2021 - 2022",
  },
  {
    title: "Note Taker",
    time: "2021 - 2023",
  },
];

export const skills = [
  {
    title: "Public Speaking",
    description: "Gave presentations at conferences and seminars",
  },
  {
    title: "Education",
    description: "Lead tutorials and labs for undergraduate mathematics courses",
  },
  {
    title: "Research",
    description:
      "Experience conducting independent research in mathematical analysis",
  },
  {
    title: "Programming",
    description:
      "Proficient in Python, MATLAB, and LaTeX for mathematical modeling and simulations",
  },
];

export const publications = [
  {
    title:
      "Conditions for the Non-Negativity of Excess Functionals in Constrained Variational Problems",
    authors: "Elliott Farrall",
    journal: "PhD Thesis",
    time: "September 2025",
    link: "/docs/thesis.pdf",
  },
  {
    title: "Topics in Multi-Dimensional Calculus of Variations",
    authors: "Elliott Farrall",
    journal: "PhD Confirmation Report",
    time: "January 2023",
    link: "/docs/confirmation.pdf",
  },
];

export const presentations = [
  {
    title:
      "Minimisation of the Dirichlet Energy amongst a class of constrained maps",
    event: "Introduction to my Research",
    location: "University of Surrey",
    time: "December 2024",
    link: "/slides/introduction.pdf",
  },
  {
    title: "Minimisation of a Constrained Energy Functional",
    event: "Highlights of 2024",
    location: "University of Surrey",
    time: "December 2024",
    link: "/slides/highlights-2024.pdf",
  },
  {
    title:
      "Minimisation of the Dirichlet Energy amongst a class of constrained maps",
    event: "Analysis Seminar",
    location: "University of Bath",
    time: "December 2024",
    link: "/slides/analysis-seminar.pdf",
    abstract: [
      "In this talk, we will consider the problem of minimising the Dirichlet energy subject to a pointwise Jacobian constraint with Dirichlet boundary condition. Both the Dirichlet energy and pointwise Jacobian constraints appear in a wide range of physical problems, such as elasticity, which we will briefly discuss. This talk will focus on one particular method for showing that $u$ is a minimiser, which makes use of a so-called excess functional. This functional is interesting in its own right as it serves as an example of a simple (but non-convex) functional that is not always bounded below (depending on the choice of $p$) and so the direct method may not be of use.",
      "The bulk of the talk will focus mainly on results relating to the excess functional, investigating qualitative changes that occur as $p$ is varied. In particular, we will discuss methods for establishing sufficient and necessary conditions for the excess to be bounded below. We will then apply these methods to a particular one parameter family of pressure functions, deriving sufficient and necessary bounds on the parameter. Time allowing, we will then derive the maps $u$, associated with these pressure functions $p$, that minimise the Dirichlet energy subject to a pointwise Jacobian constraint.",
    ],
  },
  {
    title: "Wirtz Pumps and Infinite Dimensions",
    event: "Amazing Maths Seminar",
    location: "University of Surrey",
    time: "October 2024",
    link: "/slides/amazing-maths.pdf",
  },
  {
    title: "Mean Hadamard Inequalities & Elasticity",
    event: "Junior Analysis Seminar",
    location: "Imperial College London",
    time: "March 2024",
    link: "/slides/jas.pdf",
    abstract: [
      "In this talk, I shall discuss a class of functional inequalities known as mean Hadamard inequalities. These inequalities generalise (in some sense) the standard Hadamard inequality. I will show how these inequalities relate to problems in elasticity, in particular, minimisation of the Dirichlet energy subject to a conservation of mass constraint. I will also take some time to discuss some various notions of convexity and how this motivates the search for new techniques to handle these minimisation problems.",
      "Although this talk will mainly be an introduction to the problem of finding mean Hadamard inequalities, I will take some time to go over some results in this area. More specifically, I will show some sufficient conditions that can be derived analytically using Fourier decomposition and weighted Poincaré inequalities and necessary conditions that use novel constructions of solutions to partial differential inclusions and numerical integration.",
      'For further details, see <a href="https://imperial.ac.uk/events/174575/elliot-sullinge-farrall-surrey-tbc">here</a>.',
    ],
  },
  {
    title: "Optimisation of a 1D Family of Polyconvex Functionals",
    event: "Singularities and Patterns in Evolution Equations",
    location: "University of Bath",
    time: "September 2023",
    link: "/posters/poster.pdf",
    abstract: [
      "In the study of nonlinear elasticity, we often study minimisers of the Dirichlet energy functional to understand how a material will deform in a given situation. Without further conditions, the existence of minimisers is readily established via the direct method. However, complications may arise when the system is given a constraint on the Jacobian. For example, we may specify that we must have unit Jacobian almost everywhere, often referred to as \\'incompressibility\\'.",
      "To incorporate this constraint, one often constructs a new functional (as in the method of Lagrange multipliers) that we will call an \\'excess\\' functional. To establish the existence of minimisers of the Dirichlet energy, we then need to show non-negativity of the excess functional. Due to how they are constructed, excess functionals are not convex (like the Dirichlet energy) but are polyconvex. The direct method can be applied to polyconvex functionals but much stronger growth/coercivity conditions must be imposed to gurantee the existence of a minimiser, which the excess functionals will not necessarily satisfy. This motivates the usage of other techniques to study these excess functionals.",
      "We now turn our attention to a parameterised 1D family of polyconvex functionals, each of which takes the form of an excess functional. We shall establish necessary and sufficient conditions on the parameter for the excess functional to be bounded below using a combination of analytic and numerical techniques including Fourier expansions, Poincar´e-type inequalities and fractal solutions to partial differential inclusions.",
    ],
  },
  {
    title: "Optimisation of a 1D Family of Polyconvex Functionals",
    event: "SIAM Student Chapter Conference",
    location: "University of Oxford",
    time: "June 2023",
    link: "/posters/poster.pdf",
    abstract: [
      "In the study of nonlinear elasticity, we often use the direct method in calculus of variations to establish to existence of minimisers of convex functionals that satisfy reasonable growth (coercivity) conditions. A typical example would be the Dirichlet energy functional under suitable boundary conditions. If we wish to optimise subject to an incompressibility constraint then we can use the method of Lagrange multipliers but the resulting augmented functional is now only polyconvex. To apply the direct method to polyconvex functionals we need to impose much stronger growth conditions that do not apply to the augmented functional.",
      "We now turn our attention to a parameterised 1D family of polyconvex functionals that are related to the augmented functional. We shall establish necessary and sufficient conditions on the parameter for a minimiser of the functional to exist using a combination of analytic and numerical techniques including Fourier expansions, Poincaré-type inequalities and fractal solutions to partial differential inclusions.",
    ],
  },
  {
    title: "Topology in Analysis",
    event: "PGR Student Seminar",
    location: "University of Surrey",
    time: "May 2023",
    link: "/slides/seminar.pdf",
  },
  {
    title: "Optimisation of a 1D Family of Polyconvex Functionals",
    event: "Internal Student Conference",
    location: "University of Surrey",
    time: "March 2023",
    link: "/posters/poster.pdf",
    abstract: [
      "The calculus of variations is an area of analysis that predominantly focuses on the optimisation of functionals (functions that map functions to scalars) by considering the effects of making small changes (variations) to functions. This leads to much more complexity than that of the \\'standard\\' calculus, where we can simply just find zeros of derivatives. In the calculus of variations, great care has to be taken regarding the spaces of functions that we consider.",
      "We will begin this talk with an exploration of some of the key concepts in the calculus of variations, including variational methods and the direct method. We will establish some definitions of convexity that are commonly used in the field and discuss their relevance to the direct method. We then move onto more current developments in the area of optimising polyconvex functionals.",
      "Such functionals are related to the so-called \\'excess\\' functionals that arise from optimising the Dirichlet energy functional under certain boundary conditions (Bevan 14). The study of polyconvex functionals is of great interest in the area of elasticity (see Open Problems in Elasticity, Ball 02) and features many un-solved problems that seemingly do not yield to the standard methods in the field.",
      "In particular, we will establish conditions for a certain parameterised family of polyconvex functionals to have a global minimum. The functionals we will be considering do not meet the usual conditions to be treated by the direct method in the calculus of variations and so we will make use of other techniques including numerical approximations, partial differential inclusions and Fourier-type analysis. We will develop several techniques for solving PDIs and evaluate the benefits of these methods in relation to analysing the functionals under consideration. Overall, we will obtain bounds on a parameter in both the cases of sufficient and necessary conditions for the existence of a global minimiser.",
    ],
  },
  {
    title: "Calculus in Infinite Dimensions",
    event: "Taste of Research for Undergraduate Students",
    location: "University of Surrey",
    time: "February 2023",
    link: "/slides/torus.pdf",
    abstract: [
      "Have you ever wondered how to take a derivative in infinite dimensions? How about optimising a function with an uncountable number of variables? These questions and more can be addressed by the \\'calculus of variations\\', an area of analysis that establishes techniques to optimise functions by considering small changes of variables (called variations).",
      "The talk shall begin with an introduction to the calculus of variations, summarising some of the key concepts and results, with particular focus on the contrast with \\'standard\\' calculus. We shall explore various optimisation tools, such as the Euler-Lagrange equation and the direct method, discussing the advantages and limitations of each. Here we will note the importance of the various definition of convexity, which will also go over.",
      "We will finish with an overview of some results in current research. In particular, these results will relate to the minimisation of a parameterised family of polyconvex functionals that are related with some open problems in the area of elasticity. Here we will also introduce partial differential inclusions, a generalisation of partial differential inclusions, and the problem of potential wells.",
    ],
  },
];
