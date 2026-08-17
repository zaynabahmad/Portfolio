export const roboticsProjects = [
  {
    number: '01',
    title: 'ANSA — UAV Flight Control System',
    description:
      'An embedded UAV flight-control system focused on GNC and control, integrating FSM-based flight modes and real-time communication on STM32, with Gazebo simulation for system testing and validation.',
    tags: ['UAV', 'GNC', 'Control', 'STM32', 'Gazebo'],
    images: [
      '/assets/projects/ansa/hero.jpeg',
      '/assets/projects/ansa/architecture.png',
      '/assets/projects/ansa/gazebo.png',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Spaceborn-Beyond-Autonomous' }],
  },
  {
    number: '02',
    title: 'Mobile Robot Navigation Analysis',
    description:
      'An experimental analysis of multiple reactive navigation algorithms for mobile robots, comparing their trajectory behavior and tracking performance using LiDAR-based sensing.',
    tags: ['Mobile Robotics', 'Navigation', 'LiDAR', 'Motion Planning'],
    images: [
      '/assets/projects/nav/environment.png',
      '/assets/projects/nav/trajectory-grid.jpeg',
      '/assets/projects/nav/performance-grid.jpeg',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/zaynabahmad/AnalysingPlanningAlgorithms' }],
  },
  {
    number: '03',
    title: 'GRAB2 — Robotic Manipulation',
    description:
      'Contributed to GRAB2, a ROS2-based robotic manipulation framework, working across motion planning, dynamics, navigation, and manipulation-related components.',
    tags: ['ROS2', 'Manipulation', 'Motion Planning', 'Dynamics', 'Robotics'],
    images: [
      '/assets/projects/grab2/scene.jpeg',
      '/assets/projects/grab2/closeup.jpeg',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/zaynabahmad/grab2' }],
  },
  {
    number: '04',
    title: 'Autonomous Robot',
    description:
      'An early autonomous mobile robotics project built using ROS1, exploring robot sensing, navigation, and autonomous behavior.',
    tags: ['Mobile Robotics', 'ROS1', 'Navigation'],
    images: [
      '/assets/projects/autobot/rviz.jpeg',
      '/assets/projects/autobot/pipeline.png',
    ],
    links: [],
  },
  {
    number: '05',
    title: 'Autonomous Racing',
    description:
      'Hands-on experience in autonomous racing and robotics competitions, working with autonomous vehicles, navigation, and real-world robotic systems.',
    tags: ['Autonomous Vehicles', 'Robotics', 'Competitions'],
    images: [
      '/assets/projects/racing/f1tenth.jpeg',
      '/assets/projects/racing/ever.jpeg',
    ],
    links: [],
    badge: 'EVER Egypt — 5th Place',
  },
]
