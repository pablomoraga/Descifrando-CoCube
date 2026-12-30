from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

llocs = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

ordre = ["HUELVA", "SEVILLA", "CADIZ", "MALAGA", "CORDOBA", "JAEN", "GRANADA", "ALMERIA"]

robot.ves_a(*llocs[ordre[0]], 45)
inici = time.time()
for ciutat in ordre:
    robot.ves_a(*llocs[ciutat], 45)
robot.text(f"{time.time() - inici:.0f} s", mida=8)
