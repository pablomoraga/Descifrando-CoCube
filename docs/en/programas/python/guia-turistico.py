from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

cities = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

for name, (x, y) in cities.items():
    robot.go_to(x, y, 45)
    robot.screen(BLUE)
    robot.text(name)
    robot.note(79, 250)
    robot.wait(1.5)
