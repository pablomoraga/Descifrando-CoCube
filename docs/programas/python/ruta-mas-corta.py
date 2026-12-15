from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

sitios = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

orden = ["HUELVA", "SEVILLA", "CADIZ", "MALAGA", "CORDOBA", "JAEN", "GRANADA", "ALMERIA"]

robot.ve_a(*sitios[orden[0]], 45)
inicio = time.time()
for ciudad in orden:
    robot.ve_a(*sitios[ciudad], 45)
robot.texto(f"{time.time() - inicio:.0f} s", tam=8)
